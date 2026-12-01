import { api } from "sdk";
import { refundStars } from "../lib/payment.js";

/** @type {Record<string, string>} */
const prompts = {
  "/start": "Open mini-app with WebApp.expand() call on launch",
  "/keyboard": "Open mini-app with KeyboardButton",
  "/minimized": "Open mini-app without calling WebApp.expand() on launch",
};

/** @param {import("@grammyjs/types").Message} message */
export default async function (message) {
  const chat_id = message.chat.id;
  /**
   * @param {string} text
   * @param {Omit<import("@grammyjs/types").Opts<never>["sendMessage"], "chat_id" | "text">} [options]
   */
  const send = (text, options) =>
    api.sendMessage({ chat_id, text, ...options });
  /** @param {unknown} value */
  const dump = (value) => {
    const text = JSON.stringify(value, null, 2);
    return send(text, {
      entities: [{ type: "pre", offset: 0, length: text.length }],
    });
  };

  if (message.successful_payment) {
    if (message.successful_payment.currency === "XTR")
      await refundStars(message);
    await dump(message.successful_payment);
    return;
  }
  if (message.chat.type !== "private") return;

  const entity = message.entities?.[0];
  if (message.text && entity?.type === "bot_command" && entity.offset === 0) {
    const [command, username] = message.text.slice(0, entity.length).split("@");
    if (Object.hasOwn(prompts, command) || command === "/refund") {
      const me = await api.getMe();
      if (!username || username.toLowerCase() === me.username?.toLowerCase()) {
        if (command === "/refund") {
          const receipt = message.reply_to_message;
          if (
            receipt?.successful_payment?.currency === "XTR" &&
            message.from &&
            receipt.from?.id === message.from.id &&
            receipt.chat.id === chat_id
          ) {
            await refundStars(receipt);
          } else {
            await send("Reply to your original Stars payment with /refund.");
          }
          return;
        }
        const mode = command.slice(1);
        const url = `https://app${me.id}.tgcloud.ai/${mode === "start" ? "" : `?mode=${mode}`}`;
        const buttons = [[{ text: "Open web app", web_app: { url } }]];
        await send(prompts[command], {
          reply_markup:
            mode === "keyboard"
              ? { keyboard: buttons }
              : { inline_keyboard: buttons },
        });
        return;
      }
    }
  }
  if (message.web_app_data) {
    const data = message.web_app_data.data;
    const echo = `Received: ${data}`;
    await send(echo.length <= 4096 ? echo : data, {
      reply_markup: { remove_keyboard: true },
    });
    return;
  }
  await dump(message.contact ?? message);
}
