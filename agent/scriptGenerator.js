import { getOpenAIClient } from "../config/openai.js";
import fs from "fs";

export async function generateScripts(testCases) {
  const client = getOpenAIClient();
  const rules = fs.readFileSync("./mcp/script-rules.mdc", "utf-8");

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [
      { role: "system", content: rules },
      { role: "user", content: JSON.stringify(testCases) }
    ],
  });

  let script = response.choices[0].message.content;

  script = `
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { CartPage } from '../pages/CartPage.js';

${script}
`;

  fs.writeFileSync("./tests/ecommerce.spec.js", script);
}
