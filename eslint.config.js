import { join } from "@std/path";

import pumpnEslintConfig from "@pumpn/eslint-config";
import { defineConfig } from "eslint/config";

const folderPath = import.meta.dirname;

if (!folderPath) {
	throw new Error("import.meta.dirname is not defined");
}

const config = defineConfig([
	...pumpnEslintConfig,
	{
		rules: {
			"@eslint-react/no-implicit-ref": "off",
			"@stylistic/lines-around-comment": "off",
			"import-x/no-restricted-paths": "off",
			"new-cap": "off",
			"no-underscore-dangle": "off",
			"sonarjs/function-name": "off",
			"tailwindcss/classnames-order": "off",
			"tailwindcss/enforces-negative-arbitrary-values": "off",
			"tailwindcss/enforces-shorthand": "off",
			"tailwindcss/migration-from-tailwind-2": "off",
			"tailwindcss/no-arbitrary-value": "off",
			"tailwindcss/no-contradicting-classname": "off",
			"tailwindcss/no-custom-classname": "off",
			"tailwindcss/no-unnecessary-arbitrary-value": "off",
			"unicorn/no-useless-undefined": "off"
		},
		settings: {
			tailwindcss: {
				config: join(folderPath, "assets/style.css")
			}
		}
	},
	{
		files: ["_types/global.d.ts"],
		rules: {
			"max-classes-per-file": "off",
			"sonarjs/no-built-in-override": "off",
			"unicorn/prevent-abbreviations": "off",
			"unicorn/require-module-specifiers": "off"
		}
	},
	{
		files: ["**/*.d.ts"],
		rules: {
			"max-classes-per-file": "off",
			"import-x/group-exports": "off",
			"import-x/prefer-default-export": "off",
			"import-x/unambiguous": "off",
			"no-unused-vars": "off",
			"sonarjs/no-built-in-override": "off",
			"unicorn/prevent-abbreviations": "off"
		}
	},
	{
		files: ["routes/**"],
		rules: {
			"import-x/prefer-default-export": "off"
		}
	}
]);

export default config;
