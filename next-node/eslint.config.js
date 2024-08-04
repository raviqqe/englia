import { default as configurations } from "@raviqqe/eslint-config";

export default [
  ...configurations,
  {
    files: ["**/route.ts{,x}"],
    rules: { "import-x/no-unresolved": "off" },
  },
];
