# Englia

[![GitHub Action](https://img.shields.io/github/actions/workflow/status/raviqqe/englia/test.yaml?branch=main&style=flat-square)](https://github.com/raviqqe/englia/actions)
[![License](https://img.shields.io/github/license/raviqqe/englia.svg?style=flat-square)](UNLICENSE)

The English dictionary for English learners at [englia.app](https://englia.app).

- [Infrastructure](infrastructure.md)
- [Release](release.md)
- [Store listing](store-listing.md)

## Development

Install [Node.js](https://nodejs.org) and [pnpm](https://pnpm.io), and then run the following commands to build, lint, and test the packages.

```sh
pnpm install
pnpm build
pnpm lint
pnpm test
```

Running the application also needs the API access token and API keys for OpenAI and RevenueCat read by [`web/src/environment.ts`](web/src/environment.ts) and [`web/src/environment`](web/src/environment). The Worker uses the KV and R2 bindings in [`web/wrangler.toml`](web/wrangler.toml). Only the standalone cache scripts and benchmark need [Cloudflare credentials](web/src/environment/node.ts).

## License

[The Unlicense](UNLICENSE), except for the following files.

- The [Inter](https://rsms.me/inter/) font in `web/src/app/routes/api.og.$word` is under the [SIL Open Font License 1.1](web/src/app/routes/api.og.$word/OFL.txt).
- Content from Wiktionary and Wikipedia in `application/test`, `web/test`, and `wiktionary/test`, and the test snapshots generated from it, is by their contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
