import { api } from "sdk";

export async function refundStars(message) {
  const payment = message.successful_payment;
  const charge = {
    user_id: message.from.id,
    telegram_payment_charge_id: payment.telegram_payment_charge_id,
  };
  let text = "Stars were refunded";
  try {
    try {
      await api.refundStarPayment(charge);
    } catch (error) {
      // A repeated update or retry can arrive after the refund succeeded.
      if (!error.description?.includes("CHARGE_ALREADY_REFUNDED")) throw error;
    }
    if (payment.is_recurring || payment.subscription_expiration_date) {
      await api.editUserStarSubscription({ ...charge, is_canceled: true });
      text += " and subscription was explicitly cancelled";
    }
    text += "!";
  } catch (error) {
    text = `Refund or cancellation failed: ${error.description ?? error.message}. Reply to the original payment with /refund to retry.`;
  }
  await api.sendMessage({ chat_id: message.chat.id, text });
}
