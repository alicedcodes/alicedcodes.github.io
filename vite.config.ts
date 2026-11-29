import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import solidV2 from "eslint-plugin-solid/configs/v2";
import { defineConfig, lazyPlugins } from "vite-plus";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    sortImports: { newlinesBetween: false },
    sortPackageJson: { sortScripts: true },
    sortTailwindcss: { stylesheet: "src/App.css" },
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }, "eslint-plugin-solid"],
    settings: solidV2.settings,
    rules: {
      ...solidV2.rules,
      "vite-plus/prefer-vite-plus-imports": "error",
    },
    options: { typeAware: true, typeCheck: true },
  },
  plugins: lazyPlugins(() => [solid(), tailwindcss()]),
});
