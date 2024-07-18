import configurations from "@raviqqe/eslint-config";

export default [
  ...configurations,
  {
    files: ["src/app/**/{root,route,_index}.ts{,x}"],
    rules: {
      "import-x/no-anonymous-default-export": "off",
      "import-x/no-default-export": "off",
      "react/display-name": "off",
    },
  },
  {
    rules: {
      "@typescript-eslint/no-unnecessary-condition": "off",
    },
  },
];
