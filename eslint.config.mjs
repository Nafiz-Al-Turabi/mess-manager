import { defineConfig } from "eslint/config";
import next from "eslint-config-next";
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default defineConfig([
  ...next,
  {
    rules: {
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/exhaustive-deps": "warn",
      "@typescript-eslint/no-explicit-any": "off",
    },
  },
]);
