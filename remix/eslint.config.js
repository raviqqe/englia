import configurations from "@raviqqe/eslint-config";

export default [
  ...configurations,
  {
    files: [
      // Next.js
      "src/app/**/{default,error,global-error,head,layout,loading,not-found,page,robots,sitemap}.ts{,x}",
      // Remix
      "src/app/**/{root,route,_index}.ts{,x}",
    ],
    rules: {
      "import-x/no-anonymous-default-export": "off",
      "import-x/no-default-export": "off",
      "react/display-name": "off",
    },
  },
  {
    rules: {
      "@typescript-eslint/no-unnecessary-condition": "off",
      "import-x/no-cycle": "off",
      "import-x/no-unresolved": "off",
    },
  },
];
