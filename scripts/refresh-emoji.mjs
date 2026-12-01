import {
  copyFile,
  mkdir,
  mkdtemp,
  readdir,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";

const token = process.env.BOT_TOKEN;
if (!token) throw new Error("Set BOT_TOKEN to refresh the demo emoji packs.");

async function request(path) {
  const response = await fetch(`https://api.telegram.org/${path}`, {
    signal: AbortSignal.timeout(30000),
  });
  if (!response.ok)
    throw new Error(`Emoji download failed (HTTP ${response.status})`);
  return response;
}

async function method(name, params) {
  const response = await request(
    `bot${token}/${name}?${new URLSearchParams(params)}`,
  );
  const data = await response.json();
  if (!data.ok) throw new Error(`Telegram rejected ${name}`);
  return data.result;
}

const output = fileURLToPath(new URL("../public/emoji", import.meta.url));
const staging = await mkdtemp(join(tmpdir(), "kitchen-sink-emoji-"));
try {
  for (const name of ["ApplicationEmoji", "NecoMoji"]) {
    const { stickers } = await method("getStickerSet", { name });
    if (!stickers?.length) throw new Error(`Empty sticker set: ${name}`);
    const emojis = [];
    for (let i = 0; i < stickers.length; i += 4) {
      const batch = await Promise.all(
        stickers.slice(i, i + 4).map(async (sticker) => {
          const { file_path } = await method("getFile", {
            file_id: sticker.file_id,
          });
          const response = await request(`file/bot${token}/${file_path}`);
          const bytes = Buffer.from(await response.arrayBuffer());
          const ext = sticker.is_animated
            ? "json"
            : sticker.is_video
              ? "webm"
              : "webp";
          const id = sticker.custom_emoji_id;
          const filename = `${id}.${ext}`;
          await writeFile(
            join(staging, filename),
            sticker.is_animated ? gunzipSync(bytes) : bytes,
          );
          return {
            id,
            file_path: `/emoji/${filename}`,
            is_animated: sticker.is_animated,
            is_video: sticker.is_video,
          };
        }),
      );
      emojis.push(...batch);
    }
    await writeFile(join(staging, `${name}.json`), JSON.stringify({ emojis }));
  }
  await mkdir(output, { recursive: true });
  // Publish the manifests after all their referenced files are in place.
  const published = new Set((await readdir(staging)).sort());
  for (const name of published) {
    await copyFile(join(staging, name), join(output, `${name}.tmp`));
    await rename(join(output, `${name}.tmp`), join(output, name));
  }
  for (const entry of await readdir(output, { withFileTypes: true })) {
    if (
      entry.isFile() &&
      /^\d+\.(json|webm|webp)$/.test(entry.name) &&
      !published.has(entry.name)
    ) {
      await rm(join(output, entry.name));
    }
  }
} finally {
  await rm(staging, { recursive: true, force: true });
}
