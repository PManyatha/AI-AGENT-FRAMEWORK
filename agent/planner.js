import { getOpenAIClient } from "../config/openai.js";
import fs from "fs";

export async function generateTestCases() {
  const client = getOpenAIClient();
  const rules = fs.readFileSync("./mcp/test-case-rules.mdc", "utf-8");

  const prompt = `
Website: https://practice.qabrains.com/

Generate test cases for:
1. Login functionality
2. Add product to cart
3. Checkout flow

Include:
- Positive cases
- Negative cases
- Edge cases
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: rules },
      { role: "user", content: prompt }
    ],
  });

  let content = response.choices[0].message.content.trim();

  try {
    const testCases = JSON.parse(content);

    fs.writeFileSync(
      "./data/test-cases/ecommerce.json",
      JSON.stringify(testCases, null, 2)
    );

    return testCases;

  } catch (err) {
    console.error("❌ JSON Parse Failed. Raw output:\n", content);
    throw err;
  }
}
