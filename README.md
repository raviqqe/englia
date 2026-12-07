# Englia

[![GitHub Action](https://img.shields.io/github/actions/workflow/status/raviqqe/englia/test.yaml?branch=main&style=flat-square)](https://github.com/raviqqe/englia/actions)
[![License](https://img.shields.io/github/license/raviqqe/englia.svg?style=flat-square)](UNLICENSE)

The English dictionary for English learners at [englia.app](https://englia.app).

- [Store listing](store-listing.md)
- [Release](release.md)
- [Infrastructure](infrastructure.md)

## Development

Install [Node.js](https://nodejs.org) 26 and [pnpm](https://pnpm.io), and then run the following commands to build, lint, and test the packages.

```sh
pnpm install
pnpm build
pnpm lint
pnpm test
```

Running the application also needs the environment variables that [`remix/src/environment.ts`](remix/src/environment.ts) and [`remix/src/environment`](remix/src/environment) read, such as API keys of Cloudflare, OpenAI, and RevenueCat.

## License

[The Unlicense](UNLICENSE), except for the following files.

- The [Inter](https://rsms.me/inter/) font in `remix/src/app/routes/api.og.$word` is under the [SIL Open Font License 1.1](remix/src/app/routes/api.og.$word/OFL.txt).
- Content from Wiktionary and Wikipedia in `application/test`, `remix/test`, and `wiktionary/test`, and the test snapshots generated from it, is by their contributors under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
