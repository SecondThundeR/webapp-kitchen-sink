# Telegram Mini Apps Kitchen Sink

A React and Vite playground for the Telegram Mini App SDK. Telegram Serverless hosts the frontend, authenticates calls to the Mini App endpoints, and delivers bot updates to JavaScript handlers.

[Demo](https://t.me/webappkitchensink_bot) · [Handlers playground](https://t.me/webappkitchensink_bot/handlers) · [Open the close demo](https://t.me/webappkitchensink_bot/handlers?startapp=close)

## Development

Use Node 26.14.0 (see `.nvmrc`) and pnpm 12.26.0. From the repository root:

```sh
pnpm install
pnpm dev
pnpm test
pnpm typecheck
pnpm build
```

Vite serves the frontend on port 3001 by default. Local tests exercise the bot and endpoints against a simulated Telegram SDK. Interactive endpoint calls require the Mini App to be opened inside Telegram on its tgcloud origin.

| Location             | Purpose                                                                                  |
| -------------------- | ---------------------------------------------------------------------------------------- |
| `src/`               | Mini App UI and typed calls to the backend                                               |
| `tgcloud/endpoints/` | Session validation, regular and Stars invoice links, prepared messages and buttons, ping |
| `tgcloud/handlers/`  | Chat commands and messages, callback queries, shipping and checkout                      |
| `tgcloud/lib/`       | Invoice validation and Stars refund handling                                             |
| `public/emoji/`      | Bundled emoji packs, served with the frontend                                            |

## Emoji packs

The picker uses NecoMoji on lower-performance Android devices and ApplicationEmoji elsewhere. Both manifests and their media are included in a clean build. To refresh them, set `BOT_TOKEN` in your shell and run `pnpm refresh:emoji`. Review the changes to `public/emoji/` and include them in the next release.

The **Refresh emoji packs** workflow runs Mondays at 00:00 UTC and can also be started manually. To enable it, add the Telegram Bot API token as a repository Actions secret named `BOT_TOKEN`. Under **Settings → Actions → General → Workflow permissions**, enable **Allow GitHub Actions to create and approve pull requests** so the workflow can open a PR when the packs change. If the token is missing or blank, the workflow skips the refresh.

## Deploy to a test bot

1. Enable Serverless for the test bot in BotFather and use a separate checkout for that bot. For interactive setup, log in with the test bot's CLI access token. Login also fetches the deployed revision.

   ```sh
   npx --yes --package=@tgcloud/cli@0.2.0 tgcloud login
   ```

   For token-based setup, set `TGCLOUD_TOKEN` to the test bot's CLI access token in your shell. If the bot already has deployed code or a hosted site, fetch its current revision before the first deployment from this checkout.

   ```sh
   npx --yes --package=@tgcloud/cli@0.2.0 tgcloud fetch
   ```

2. Set `PAYMENT_PROVIDER_TOKEN` from the bot's test payment provider in the deployment environment. The release script creates a private backend module during upload. People with access to the bot's Serverless project can read this module. Keep the token out of Vite variables, client assets, and git.

3. Run `pnpm deploy:serverless`. This builds the site, pushes all functions and static files, and syncs Telegram's managed webhook. Use this script for subsequent pushes so that the generated payment module is included. Syncing transfers update delivery for the linked bot and preserves queued updates.

4. Set the test bot's Mini App URL in BotFather to the URL printed by the CLI. Exercise `/start`, `/keyboard` with sendData, and `/minimized`. In the Mini App, try ping, both prepared-item demos, the emoji picker, a test-provider invoice with shipping, and a Stars invoice. Verify the bot confirms the refund and cancels a recurring test subscription. To retry a refund, reply to that payment receipt with `/refund`. To retry cancellation, reply to the first subscription payment receipt with the same command.

## Production deployment

Add two GitHub Actions repository secrets under **Settings → Secrets and variables → Actions**. Set `TGCLOUD_TOKEN` to the production bot’s Serverless CLI access token and `PAYMENT_PROVIDER_TOKEN` to the payment provider token for that same bot.

On each push to `main`, CI runs lint, tests, type checking, and the build. When they pass, it uploads the built site and functions to Telegram Serverless and syncs the production bot’s webhook. [Telegram Serverless guide](https://core.telegram.org/bots/serverless)

## Credits

[telegram-bot-template](https://github.com/bot-base/telegram-bot-template)

## License

[MIT](./LICENSE)
