import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import globals from "globals";
import tseslint from "typescript-eslint";

export default [
    { ignores: [".astro/**", ".vercel/**", "dist/**", "node_modules/**", "var/**"] },
    js.configs.recommended,
    ...astro.configs.recommended,
    {
        languageOptions: {
            globals: { ...globals.browser, ...globals.node },
        },
    },
    {
        files: ["**/*.ts"],
        languageOptions: { parser: tseslint.parser },
        rules: {
            "no-undef": "off",
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": ["error", { caughtErrors: "none" }],
        },
        plugins: { "@typescript-eslint": tseslint.plugin },
    },
    {
        files: ["**/*.astro"],
        languageOptions: { parserOptions: { parser: tseslint.parser } },
    },
];
