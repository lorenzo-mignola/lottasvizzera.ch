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
  files: ["src/**/*.tsx"],
  rules: {
    "max-lines": [
      "error",
      { max: 100, skipBlankLines: true, skipComments: true },
    ],
  },
}, {
  files: [
    "src/lib/**/*.ts",
    "src/features/**/*.ts",
    "src/app/**/*.ts",
    "src/proxy.ts",
  ],
  rules: {
    "max-lines": [
      "error",
      { max: 200, skipBlankLines: true, skipComments: true },
    ],
  },
}, {
  files: ["src/**/*.{ts,tsx}"],
  rules: {
    "complexity": ["error", 10],
    "max-depth": ["error", 3],
    "max-params": ["error", 4],
  },
}, {
  files: ["src/components/**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["@/features/*", "@/app/*"],
            message: "Shared components must not import from features or app.",
          },
        ],
      },
    ],
  },
}, {
  files: ["src/content/**/*.{ts,tsx}", "src/lib/**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["@/components/*", "@/features/*", "@/app/*"],
            message: "Content and lib modules must not import from components, features, or app.",
          },
        ],
      },
    ],
  },
}, {
  files: ["src/features/**/*.{ts,tsx}"],
  rules: {
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          {
            group: ["@/app/*", "@/features/*"],
            message: "Use relative imports within the same feature; compose cross-feature modules in app/ or promote to components/shared/.",
          },
        ],
      },
    ],
  },
}, {
  files: [
    "src/components/ui/**/*.{ts,tsx}",
    "src/app/(root)/design-system/**/*.{ts,tsx}",
  ],
  rules: {
    "complexity": "off",
    "max-depth": "off",
    "max-lines": "off",
    "max-params": "off",
  },
}, {
  files: ["src/components/ui/**/*.{ts,tsx}"],
  rules: {
    "react-refresh/only-export-components": "off",
  },
});
