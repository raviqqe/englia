// TODO Remove this split from `infrastructure/node.ts`.
// Without this hack, we get the following build error in the `next-node` project.
// ../node_modules/.pnpm/import-fresh@3.3.1/node_modules/import-fresh/index.js
// Critical dependency: the request of a dependency is an expression
export * from "../screenshot-capturer.js";
