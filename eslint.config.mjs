import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

import evst from "@evst/eslint-plugin";
import tseslint from "typescript-eslint";

const tsconfigRootDir = dirname(fileURLToPath(import.meta.url));

export default [
  {
    ignores: ["dist/**", "coverage/**"],
  },
  {
    files: ["**/*.ts"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: ["./tsconfig.app.json", "./tsconfig.spec.json"],
        tsconfigRootDir,
      },
    },
    plugins: { evst },
    ...evst.configs.evst,
  },
];
