import { api, BotApiError } from "sdk";

/** @template T
 * @param {() => Promise<T>} operation */
async function retryServerError(operation) {
  try {
    return await operation();
  } catch (error) {
    if (
      !(error instanceof BotApiError) ||
      !(error.code >= 500 && error.code < 600) ||
      error.parameters?.retry_after
    )
      throw error;
    return operation();
  }
}

/** @param {unknown} error */
function retryInstructions(error) {
  const wait = error instanceof BotApiError && error.parameters?.retry_after;
  return wait
    ? `Wait ${wait} seconds, then reply to this payment receipt with /refund.`
    : "Reply to this payment receipt with /refund to retry.";
}

/** @param {import("@grammyjs/types").Message} message */
export async function refundStars(message) {
  const payment = message.successful_payment;
  if (!payment || !message.from) return;
  const charge = {
    user_id: message.from.id,
    telegram_payment_charge_id: payment.telegram_payment_charge_id,
  };

  let refund = "Stars refunded";
  try {
    await retryServerError(() => api.refundStarPayment(charge));
  } catch (error) {
    if (
      !(error instanceof BotApiError) ||
      !error.description.includes("CHARGE_ALREADY_REFUNDED")
    )
      refund = `Refund unconfirmed. ${retryInstructions(error)}`;
  }

  const status = [refund];
  if (payment.is_first_recurring) {
    try {
      await retryServerError(() =>
        api.editUserStarSubscription({ ...charge, is_canceled: true }),
      );
      status.push("Subscription renewal is off.");
    } catch (error) {
      status.push(`Cancellation unconfirmed. ${retryInstructions(error)}`);
    }
  } else if (payment.is_recurring || payment.subscription_expiration_date) {
    status.push(
      "To stop renewal, reply to your first subscription payment receipt with /refund.",
    );
  }

  await api.sendMessage({
    chat_id: message.chat.id,
    text: status.join("\n"),
    reply_parameters: {
      message_id: message.message_id,
      allow_sending_without_reply: true,
    },
  });
}
