import type { Emoji } from "./types";

export async function getTestEmojiSet(): Promise<{ emojis: Emoji[] }> {
  const lowEnd =
    /Telegram-Android\/[\d.]+\s+\([^;]+;\s+Android\s+[^;]+;\s+SDK\s+\d+;\s+(LOW|AVERAGE)\)/.test(
      navigator.userAgent,
    );
  const pack = lowEnd ? "NecoMoji" : "ApplicationEmoji";
  const response = await fetch(`/emoji/${pack}.json`);
  if (!response.ok)
    throw new Error(`Could not load ${pack} (HTTP ${response.status})`);
  return response.json();
}
