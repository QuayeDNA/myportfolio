/** @type {import('@ladle/react').Config} */
export default {
  stories: "src/**/*.stories.{tsx,mdx}",
  defaultStory: "button--all-variants",
  viteConfig: "vite.config.ts",
  appendToHead:
    '<style>:root { color-scheme: dark } html { background: #0c0c0c; }</style>',
  addons: {
    theme: {
      enabled: true,
      defaultState: "dark",
    },
  },
};
