import configurations from "@raviqqe/eslint-config";

export default [
  ...configurations,
  {
    files: ["src/app/**/{entry.*,root,route,routes,_index}.ts{,x}"],
    rules: {
      "import-x/export": "off",
      "import-x/no-anonymous-default-export": "off",
      "import-x/no-default-export": "off",
      "react/display-name": "off",
    },
  },
  {
    rules: {
      "@typescript-eslint/no-unnecessary-condition": "off",
      "@typescript-eslint/only-throw-error": "off",
      "import-x/no-cycle": "off",
      "import-x/no-unresolved": "off",
    },
  },
  {
    ignores: ["src/cloudflare-worker.d.ts"],
  },
];
