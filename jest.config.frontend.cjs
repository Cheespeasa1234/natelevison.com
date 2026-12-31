module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    // Use the browser version of Svelte instead of the server one
    testEnvironmentOptions: { customExportConditions: ["browser"] },
    testMatch: ["**/tests/frontend/**/*.test.ts"],
    transform: {
        "^.+\\.ts$": "ts-jest",
        "\\.svelte$": "<rootDir>/tests/helpers/svelte-transform.cjs",
        "node_modules.+\\.js$": "<rootDir>/tests/helpers/svelte-transform.cjs",
    },
    transformIgnorePatterns: ["node_modules/(?!(svelte|esm-env)/)"],
    moduleFileExtensions: ["ts", "js", "svelte", "json"],
    moduleNameMapper: {
        "^\\$lib/(.*)$": "<rootDir>/src/lib/$1",
        "^\\$app/state$": "<rootDir>/tests/helpers/app-state.ts",
    },
};
