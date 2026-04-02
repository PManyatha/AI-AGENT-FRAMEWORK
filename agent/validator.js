export function validateTestCases(testCases) {
    return testCases.every(tc =>
      tc.name &&
      Array.isArray(tc.steps) &&
      tc.testData &&
      tc.expectedResult
    );
  }