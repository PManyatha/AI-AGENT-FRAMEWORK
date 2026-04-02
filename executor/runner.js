import { exec } from "child_process";

export function runTests() {
  return new Promise((resolve, reject) => {
    exec("npx playwright test", (error, stdout, stderr) => {
      if (error) reject(stderr);
      else resolve(stdout);
    });
  });
}
