// import js from "@eslint/js";
// import globals from "globals";
// import reactHooks from "eslint-plugin-react-hooks";
// import reactRefresh from "eslint-plugin-react-refresh";
// import { defineConfig, globalIgnores } from "eslint/config";

// export default defineConfig([
//   globalIgnores(["dist"]),
//   {
//     files: ["**/*.{js,jsx}"],
//     extends: [
//       js.configs.recommended,
//       reactHooks.configs.flat.recommended,
//       reactRefresh.configs.vite,
//     ],
//     languageOptions: {
//       ecmaVersion: 2020,
//       globals: globals.browser,
//       parserOptions: {
//         ecmaVersion: "latest",
//         ecmaFeatures: { jsx: true },
//         sourceType: "module",
//       },
//     },
//     rules: {
//       "no-unused-vars": ["error", { varsIgnorePattern: "^[A-Z_]" }],
//       // 'no-unused-vars': 'off',
//       "react/prop-types": "off",
//       "react/react-in-jsx-scope": "off",
//       "no-prototype-builtins": "off",
//       "no-useless-concat": "off",
//       "no-case-declarations": "off",
//     },
//   },
// ]);

import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';
import globals from 'globals';

export default defineConfig([
	globalIgnores(['dist']),
	{
		files: ['**/*.{js,jsx}'],

		plugins: {
			react,
			'react-hooks': reactHooks,
			'react-refresh': reactRefresh,
		},

		extends: [js.configs.recommended, reactHooks.configs.flat.recommended, reactRefresh.configs.vite],

		languageOptions: {
			ecmaVersion: 2020,
			globals: globals.browser,
			parserOptions: {
				ecmaVersion: 'latest',
				ecmaFeatures: { jsx: true },
				sourceType: 'module',
			},
		},

		settings: {
			react: {
				version: 'detect',
			},
		},

		rules: {
			// Core
			'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
			'no-prototype-builtins': 'off',
			'no-useless-concat': 'off',
			'no-case-declarations': 'off',

			// React
			'react/react-in-jsx-scope': 'off',
			'react/prop-types': 'off',
			'react/jsx-uses-react': 'off',
			'react/jsx-uses-vars': 'error',

			// Hooks (important)
			'react-hooks/rules-of-hooks': 'error',
			'react-hooks/exhaustive-deps': 'warn',
		},
	},
]);
