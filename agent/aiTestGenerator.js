// import { client } from "../config/openai.js";
// import fs from "fs";

// export async function generateFullTestCases(siteData, credentials) {

//   const prompt = `
// You are a senior QA automation engineer.

// Website Analysis:
// ${JSON.stringify(siteData, null, 2)}

// Credentials:
// ${JSON.stringify(credentials)}

// Generate COMPLETE test cases covering:

// 1. Navigation testing (all menu links)
// 2. Login functionality (valid + invalid)
// 3. Form validation
// 4. UI validation
// 5. Edge cases
// 6. Negative scenarios

// Return STRICT JSON format:
// [
//   {
//     "name": "",
//     "steps": [],
//     "testData": {},
//     "expectedResult": ""
//   }
// ]
// `;

//   const response = await client.chat.completions.create({
//     model: "gpt-4o-mini",
//     messages: [{ role: "user", content: prompt }],
//   });

//   const content = response.choices[0].message.content;

//   const testCases = JSON.parse(content);

//   fs.writeFileSync(
//     "./data/final-test-cases.json",
//     JSON.stringify(testCases, null, 2)
//   );

//   return testCases;
// }

import fs from "fs";
import dotenv from "dotenv";
import { getOpenAIClient } from "../config/openai.js";

dotenv.config();

export async function generateFullTestCases(siteData, credentials) {
  const openaiKey = process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY;
  if (!openaiKey) {
    throw new Error(
      "Missing OpenAI key. Set OPENAI_API_KEY in your .env file."
    );
  }

  const client = getOpenAIClient();

  const prompt = `
You are a QA Automation Engineer.

Analyze the website data and generate complete test cases.

Include:
- Test Case ID
- Title
- Steps
- Test Data
- Expected Result

Website Data:
${JSON.stringify(siteData)}

Credentials:
${JSON.stringify(credentials)}

Return JSON format.
`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }]
  });

  let text = response.choices?.[0]?.message?.content || "";
  if (!text) throw new Error("OpenAI returned an empty response.");

  // Handle model responses wrapped in markdown code fences.
  text = text.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");

  let testCases;

  try {
    testCases = JSON.parse(text);
  } catch (err) {
    console.log("⚠️ Parsing failed, saving raw response...");
    fs.writeFileSync("./data/raw-response.txt", text);
    throw err;
  }

  fs.writeFileSync(
    "./data/final-test-cases.json",
    JSON.stringify(testCases, null, 2)
  );

  return testCases;
}
