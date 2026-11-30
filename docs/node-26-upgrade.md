# Node.js 24.22.3 to 26.13.1

Assessed on 2026-11-30. **The project now pins Node 26.13.1 and installs pnpm explicitly in its web builder.** The API, bot and web build passed the same local checks on both runtimes. The remaining release check is Telegram connectivity from the deployed Railway services.

## Verification

Two isolated copies of the working tree ran on macOS arm64 with pnpm 12.23.0 and the same lockfile (SHA-256 prefix `529a387f2c93`). Each started with an empty `node_modules` and reused the local pnpm package store. Results were identical on Node 24.22.3 and 26.13.1 except for the negotiated HTTP version.

| Check | Result on both versions |
| --- | --- |
| Frozen install and CI commands | `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck` and `pnpm build` passed. Turbo executed all 13 tasks with caching bypassed. |
| API development and production entry points | Native TypeScript watch startup and the bundled server served `/health`, returned 401 for missing credentials and accepted correctly signed test init data. |
| API calls to a local TLS server advertising HTTP/1.1 and HTTP/2 | The emoji route posted a sticker-set request, decompressed a streamed gzip fixture and forwarded WebP bytes. Node 24 used HTTP/1.1 and Node 26 used HTTP/2. The harness redirected the upstream URL and retained Node's built-in fetch and TLS certificate validation. |
| Bot startup with a local Telegram stand-in | Source and bundled webhook mode reached `getMe`, `setWebhook` and the bot health route. Bundled polling mode reached `deleteWebhook` and `getUpdates`. |

After applying the pins, the frozen install, uncached CI commands, API and bot startup checks all passed on 26.13.1. The Alpine image built for linux/amd64 and linux/arm64. On both architectures nginx served the HTML and its JavaScript entry bundle with HTTP 200. Only the emulated amd64 run logged `io_setup() failed` on this ARM Mac.

At rollout, verify the Node version in Railway's API and bot logs, then check one Telegram file download and one bot update using a staging bot. The local tests used synthetic credentials. The README's suggested Railway watch paths omit a root-only runtime pin change, so confirm each service actually redeployed. [Deployment settings](../README.md#railway-deployment)

## What changes

| Component | 24.22.3 | 26.13.1 | Project impact |
| --- | --- | --- | --- |
| Support | Krypton, Maintenance LTS until April 2028 | Lithium, Active LTS, supported until April 2029 | One more year of upstream support. [Node release schedule](https://github.com/nodejs/Release/blob/main/schedule.json) |
| JavaScript engine | V8 13.6 | V8 14.6 | Temporal is available by default. The browser running the Telegram Mini App supplies its own JavaScript engine. [Release index](https://nodejs.org/dist/index.json) · [Node 26 changes](https://nodejs.org/en/blog/release/v26.0.0) · [Web Dockerfile](../apps/web/Dockerfile) |
| Built-in HTTP client | Undici 7.30.2 | Undici 8.12.4 | Node's global `fetch` can now negotiate HTTP/2 by default on HTTPS connections. Both November security releases include the HTTP/TLS fixes and OpenSSL 3.5.9. [24.22.3 notes](https://nodejs.org/en/blog/release/v24.22.3) · [26.13.1 notes](https://nodejs.org/en/blog/release/v26.13.1) · [Undici 8 changes](https://github.com/nodejs/undici/releases/tag/v8.0.0) · [Release index](https://nodejs.org/dist/index.json) |
| Native module ABI | 137 | 147 | Install dependencies in the target build environment. The lockfile includes Linux/musl binaries for Rolldown, Tailwind Oxide, Lightning CSS and OXC. Verify the Alpine build on the deployment architecture. [Release index](https://nodejs.org/dist/index.json) · [Workspace lockfile](../pnpm-lock.yaml) |

## Compatibility by service

- **Web build.** Node stopped shipping Corepack in v25. The builder now uses `node:26.13.1-alpine` and installs pnpm with `npm install --global pnpm@12.23.0`, matching CI. The final image serves static files with nginx. [Project Dockerfile](../apps/web/Dockerfile) · [CI workflow](../.github/workflows/ci.yml) · [Node 25 changes](https://nodejs.org/en/blog/release/v25.0.0) · [Official Alpine image source](https://github.com/nodejs/docker-node/blob/1274f3ee37d4d0e59d308ea25b83d9e21e4db862/26/alpine3.24/Dockerfile)
- **API.** Telegram method calls, file lookup and emoji downloads use global `fetch`. Exercise a JSON POST and a streamed `.tgs` download with its gzip conversion. Hono's pinned HTTP adapter calls the supported `writeHead()`. The emoji route uses public `node:stream` conversions. Telegram authentication uses HMAC-SHA256 and `timingSafeEqual`. These paths avoid the removed `writeHeader()` alias, private `_stream_*` modules and implicit short GCM tags. [Telegram client](../apps/api/src/utils/telegram-api.ts) · [Emoji route](../apps/api/src/routes/emojis.routes.ts) · [Authentication](../apps/api/src/utils/validate-init-data.ts) · [Hono adapter 2.1.11](https://github.com/honojs/node-server/blob/v2.1.11/src/listener.ts) · [Node 26 deprecations](https://nodejs.org/download/release/v26.13.1/docs/api/deprecations.html)
- **Bot.** grammY 1.48.0 uses `node-fetch` 2.7.0 for its default Node client, so the bundled Undici upgrade directly affects the API's requests. The bot's polling and webhook startup each contact Telegram. Its webhook listener shares the Hono adapter with the API. [grammY Node shim](https://github.com/grammyjs/grammY/blob/v1.48.0/src/shim.node.ts) · [Lockfile](../pnpm-lock.yaml) · [Bot entry point](../apps/bot/src/main.ts)
- **TypeScript and tooling.** Node 26 removes `--experimental-transform-types`. Both dev scripts use native type stripping through `node --watch`, which is stable in both versions. The shared compiler config enforces erasable syntax. The `node22` targets in tsdown describe the syntax of the emitted JavaScript and can run on 26. The workspace already uses `@types/node` 26.6.11. [Node TypeScript history](https://nodejs.org/download/release/v26.13.1/docs/api/typescript.html) · [Shared compiler options](../tsconfig.base.json) · [API scripts](../apps/api/package.json) · [Bot scripts](../apps/bot/package.json) · [API build config](../apps/api/tsdown.config.ts) · [Bot build config](../apps/bot/tsdown.config.ts) · [Catalog](../pnpm-workspace.yaml)

## Runtime selection

The six manifests and Docker builder pin 26.13.1. CI reads the version from `.nvmrc`. With engine checks enabled, contributors must select this exact patch before installing dependencies. On Railway services using Railpack, `RAILPACK_NODE_VERSION` takes priority over the manifest, and `engines.node` takes priority over `.nvmrc`. Check the resolved Node version in each backend's deployment log. [Workspace manifest](../package.json) · [Local pin](../.nvmrc) · [CI workflow](../.github/workflows/ci.yml) · [Deployment guide](../README.md) · [Railpack version selection](https://railpack.com/languages/node/#nodejs)
