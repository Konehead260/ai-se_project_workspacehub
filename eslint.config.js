const tseslint = require("typescript-eslint");
const reactHooks = require("eslint-plugin-react-hooks");
const reactRefresh = require("eslint-plugin-react-refresh").default;
const globals = require("globals");
const eslintConfigPrettier = require("eslint-config-prettier");

const clientFiles = ["client/src/**/*.{ts,tsx}"];
const serverFiles = ["server/src/**/*.ts"];

module.exports = tseslint.config(
  {
    ignores: ["**/dist/**", "**/node_modules/**"],
  },
  {
    files: clientFiles,
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        project: "./client/tsconfig.app.json",
        tsconfigRootDir: __dirname,
      },
    },
  },
  {
    files: serverFiles,
    extends: [...tseslint.configs.recommendedTypeChecked],
    languageOptions: {
      globals: globals.node,
      parserOptions: {
        project: "./server/tsconfig.json",
        tsconfigRootDir: __dirname,
      },
    },
  },
  {
    files: [...clientFiles, ...serverFiles],
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
  {
    files: clientFiles,
    plugins: {
      "react-hooks": reactHooks,
      "react-refresh": reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      "react-refresh/only-export-components": [
        "warn",
        { allowConstantExport: true },
      ],
    },
  },
  eslintConfigPrettier,
);
