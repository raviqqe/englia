import nextJest from "next/jest.js";

export default nextJest({ dir: "src" })({
  testEnvironment: "jest-environment-jsdom",
  testPathIgnorePatterns: ["/test/"],
});
