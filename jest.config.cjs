module.exports = {
    testEnvironment: "node",
    testMatch: [
        "<rootDir>/__test__/**/*.test.ts",
        "<rootDir>/__test__/**/*.spec.ts",
    ],
    moduleFileExtensions: ["ts", "js", "json"],
    transform: {
        "^.+\\.ts$": ["ts-jest", {
            tsconfig: "<rootDir>/tsconfig.jest.json",
        }],
    },
    globalSetup: "<rootDir>/__test__/setup/globalSetup.cjs",
    globalTeardown: "<rootDir>/__test__/setup/globalTeardown.cjs",
    testTimeout: 120000,
};
