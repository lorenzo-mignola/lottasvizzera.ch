import antfu from "@antfu/eslint-config";

export default antfu({
  formatters: true,
  react: true,
  nextjs: true,
  ignores: [
    "dist",
    ".next",
    ".vscode",
    ".agents",
    "docs",
    "DESIGN.md",
    "GLOSSARY.md",
  ],
  stylistic: {
    "brace-style": "1tbs",
    "semi": true,
    "quotes": "double",
  },
}, {
  files: ["src/components/ui/**/*.{ts,tsx}"],
  rules: {
    "react-refresh/only-export-components": "off",
  },
}, {
  files: ["tests/**/*.{ts,mjs}"],
  rules: {
    "test/no-import-node-test": "off",
  },
});
