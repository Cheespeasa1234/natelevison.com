module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    testMatch: ["**/tests/backend/**/*.test.ts"],
    moduleNameMapper: { "^\\$lib/(.*)$": "<rootDir>/src/lib/$1" },
};