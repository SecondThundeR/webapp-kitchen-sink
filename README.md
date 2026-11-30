# Telegram Mini Apps Kitchen Sink

A monorepo featuring every possible use case of Telegram Mini App SDK, covering all available public API. This monorepo runs on **Node 26** with **pnpm** as the package manager, **Hono** as the API framework, **Grammy** as the Telegram Bot framework, and **React + Vite** for the frontend. Backend apps are bundled with **tsdown** for production. The bot and API run on Railway. Deploy the frontend as a Telegram Serverless Mini App to use the Serverless API. The frontend and Hono API share TypeScript types.

[Demo](https://t.me/webappkitchensink_bot)

[Demo with deeplink to handlers page](https://t.me/webappkitchensink_bot/handlers)

[Demo with deeplink to handlers page with predefined query](https://t.me/webappkitchensink_bot/handlers?startapp=close)

## Project Structure

```
webapp-kitchen-sink/
├── apps/
│   ├── api/          # Hono backend server
│   ├── bot/          # Grammy Telegram bot
│   └── web/          # React + Vite frontend on Telegram Serverless
│       ├── tgcloud.jsonc           # Serves the Vite dist/ build
│       └── tgcloud/endpoints/      # Mini App endpoints, including ping.js
├── packages/
│   ├── config/       # Shared env config (valibot)
│   └── contracts/    # Shared type definitions
├── biome.json        # Linting & formatting config
├── pnpm-workspace.yaml # Workspace packages and dependency catalog
├── package.json      # Root workspace configuration
└── tsconfig.base.json
```

## Environment Variables

### API Service

| Variable                 | Required | Description                                                                                |
| ------------------------ | -------- | ------------------------------------------------------------------------------------------ |
| `BOT_TOKEN`              | Yes      | Token for Telegram's Bot                                                                   |
| `PAYMENT_PROVIDER_TOKEN` | Yes      | Test token for payment provider. Better to use Smart Glocal Test token                     |
| `PORT`                   | No       | Server port. Defaults to `3000`. Railway sets this automatically                           |
| `FRONTEND_URL`           | Yes      | Telegram-hosted Mini App origin for CORS and CSRF, including https:// and no trailing slash |

### Bot Service

| Variable              | Required | Description                                                                                                                                        |
| --------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `BOT_TOKEN`           | Yes      | Token for Telegram's Bot                                                                                                                           |
| `WEB_APP_URL`         | Yes      | Telegram-hosted Mini App URL used by the bot’s launch buttons                                             |
| `BOT_MODE`            | Yes      | Use this to launch bot in `polling` or `webhook` mode                                                                                              |
| `LOG_LEVEL`           | No       | Level for pino logger. Defaults to `info`                                                                                                          |
| `DEBUG`               | No       | Enable verbose logging. Defaults to `false`                                                                                                        |
| `BOT_WEBHOOK`         | No       | Full public HTTPS URL of the bot's `/webhook` route. Required if `BOT_MODE` is set to `webhook`                        |
| `BOT_WEBHOOK_SECRET`  | No       | Secret data for validating webhook requests. Use `openssl rand --hex 32` to generate new one. Required if `BOT_MODE` is set to `webhook`           |
| `BOT_ALLOWED_UPDATES` | No       | List of allowed update types. Useful if you want to receive certain updates from the Bot API, rather than just those that are delivered by default |
| `SERVER_HOST`         | No       | Bot's backend host. Required if `BOT_MODE` is set to `webhook`                                                                                     |
| `SERVER_PORT`         | No       | Bot's backend port. Required if `BOT_MODE` is set to `webhook`                                                                                     |

### Mini App frontend

| Variable       | Required | Description                                                 |
| -------------- | -------- | ----------------------------------------------------------- |
| `VITE_API_URL` | Yes      | Public HTTPS origin of the Hono API, embedded at build time |
| `PORT`         | No       | Local Vite dev server port. Defaults to `3001`               |

## Local Development

### Prerequisites

- [Node](https://nodejs.org) 26.13.1 (see `.nvmrc`)
- [pnpm](https://pnpm.io) 12.23.0 and higher

Both are enforced via `engine-strict=true` in `.npmrc`. A `preinstall` hook also blocks `npm`/`yarn`.

### Setup

```bash
# Install dependencies
pnpm install

# Start all services in development mode
pnpm dev
```

### Environment Files

Create `.env` files for local development:

**`apps/api/.env`**

```env
BOT_TOKEN=<bot token>
PAYMENT_PROVIDER_TOKEN=<token from payment provider>
PORT=3000
FRONTEND_URL=<url from tunnel>
```

**`apps/bot/.env`**

```env
BOT_TOKEN=<bot token>
WEB_APP_URL=<url from tunnel>
BOT_MODE=polling
LOG_LEVEL=debug
DEBUG=true
```

**`apps/web/.env`**

```env
VITE_API_URL=<url from tunnel>
PORT=3001
```

## Deploy the Mini App to Telegram Serverless

The Handlers playground uses `Telegram.WebApp.Serverless.call()` to call the bundled `ping` endpoint. Telegram serves the Mini App and the endpoint from the same origin.

For the first deployment, enable Serverless for your bot in BotFather. From the repo root, link the web app using the token from **Serverless → CLI Access**.

```bash
(cd apps/web && npx --yes --package=@tgcloud/cli@0.2.0 tgcloud login)
```

Set `VITE_API_URL` to the public HTTPS origin of your Railway API in `apps/web/.env.production.local` or in your shell. Sign in to the Railway CLI with `railway login` and link the checkout to the bot’s Railway project with `railway link`. The deploy command reads the webhook URL, secret and allowed update types from the production `bot` service after the frontend build.

Run the deploy command from the repo root for each release.

```bash
pnpm deploy:serverless
```

The command builds the frontend and pushes `dist/` and the `ping` endpoint together. A Serverless push can clear the external webhook, so the deploy command then registers the Railway webhook again and checks its URL. Queued updates are preserved. On the first deployment, set the Mini App URL in BotFather and the Railway bot’s `WEB_APP_URL` to the address printed by the CLI. Set the Railway API’s `FRONTEND_URL` to that origin. Open the Mini App through Telegram and select **Handlers → Serverless.call → Call ping** to verify the reply `{"message":"pong"}`. [Telegram Serverless hosting guide](https://core.telegram.org/bots/serverless#mini-app-front-end)

## Railway Deployment

### Service Configuration

#### API Service

| Setting       | Value                                          |
| ------------- | ---------------------------------------------- |
| Build Command | `pnpm --filter @webapp-kitchen-sink/api build` |
| Start Command | `pnpm --filter @webapp-kitchen-sink/api start` |
| Watch Paths   | `apps/api/**`, `packages/**`                   |

#### Bot Service

| Setting       | Value                                          |
| ------------- | ---------------------------------------------- |
| Build Command | `pnpm --filter @webapp-kitchen-sink/bot build` |
| Start Command | `pnpm --filter @webapp-kitchen-sink/bot start` |
| Watch Paths   | `apps/bot/**`, `packages/**`                   |

### Health Checks

The API includes a health endpoint at `/health`. Configure Railway's health check:

| Setting | Value     |
| ------- | --------- |
| Path    | `/health` |
| Timeout | `30s`     |

## Available Scripts

### Root

| Script               | Description                                         |
| -------------------- | --------------------------------------------------- |
| `pnpm dev`           | Start all services in development mode              |
| `pnpm build`         | Build all packages (bot + api bundles, web bundle)  |
| `pnpm deploy:serverless` | Build and deploy the Mini App and its ping endpoint to Telegram |
| `pnpm typecheck`     | Run `tsc` across the workspace (project references) |
| `pnpm lint`          | Check for linting issues                            |
| `pnpm lint:write`    | Fix linting issues automatically                    |
| `pnpm format`        | Format all files                                    |
| `pnpm clean:modules` | Remove all `node_modules` and lockfile              |

### API (`apps/api`)

| Script           | Description                                          |
| ---------------- | ---------------------------------------------------- |
| `pnpm dev`       | Run via `node --watch` with native TS support        |
| `pnpm build`     | Bundle to `dist/index.mjs` with tsdown               |
| `pnpm start`     | Run the production bundle                            |
| `pnpm typecheck` | Type-check and emit `.d.ts` for downstream consumers |

### Bot (`apps/bot`)

| Script           | Description                                   |
| ---------------- | --------------------------------------------- |
| `pnpm dev`       | Run via `node --watch` with native TS support |
| `pnpm build`     | Bundle to `dist/main.mjs` with tsdown         |
| `pnpm start`     | Run the production bundle                     |
| `pnpm typecheck` | Type-check the bot package                    |

### Web (`apps/web`)

| Script           | Description                                                        |
| ---------------- | ------------------------------------------------------------------ |
| `pnpm dev`       | Start Vite dev server                                              |
| `pnpm build`     | Build the production frontend into `dist/` for Telegram Serverless |
| `pnpm preview`   | Preview production build locally (Vite, not used in deployment)    |
| `pnpm typecheck` | Type-check the React app                                           |

## Dependency Management

Shared dependency versions live in `pnpm-workspace.yaml` under `catalog:`. Packages reference them with `"hono": "catalog:"` etc. To check for updates: `pnpm outdated -r`. To upgrade interactively: `pnpm update -r --latest -i`. Renovate is configured (`renovate.json`) to open weekly PRs.

## Credits

- [telegram-bot-template](https://github.com/bot-base/telegram-bot-template)

## License

[MIT](./LICENSE)
