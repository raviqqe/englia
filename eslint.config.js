import configurations from "@raviqqe/eslint-config";

export default [
  ...configurations,
  {
    files: [
      // For Next.js
      "src/app/**/{error,global-error,head,layout,loading,not-found,page,robots,sitemap}.ts{,x}",
      // For Remix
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
    },
  },
];
