import configurations from "@raviqqe/eslint-config";

export default [
  ...configurations,
  {
    files: [
      "src/app/**/{error,global-error,head,layout,loading,not-found,page,robots,sitemap}.ts{,x}",
      "src/remix/**/{root,route,_index}.ts{,x}",
    ],
    rules: {
      "import/no-anonymous-default-export": "off",
      "import/no-default-export": "off",
      "react/display-name": "off",
    },
  },
  {
    rules: {
      "@typescript-eslint/no-unnecessary-condition": "off",
    },
  },
];
