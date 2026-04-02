import fs from "fs";
import { launchBrowser } from "./agent/browserAgent.js";
import { extractDOM } from "./agent/domExtractor.js";
import { analyzeFullSite } from "./agent/fullSiteAnalyzer.js";
import { generateFullTestCases } from "./agent/aiTestGenerator.js";
import { askForApproval } from "./agent/humanApproval.js";
import { generateScripts } from "./agent/scriptGenerator.js";
import { runTests } from "./executor/runner.js";
import { saveReport } from "./utils/fileManager.js";

const URL = "https://practice.qabrains.com/";

async function run() {
  const credentials = JSON.parse(
    fs.readFileSync("./data/test-data/credentials.json")
  );

  console.log("🌐 Launching browser...");
  const { browser, page } = await launchBrowser();

  try {
    console.log("🌐 Opening website...");
    await page.goto(URL);

    console.log("🧠 Extracting DOM...");
    const dom = await extractDOM(page);

    // Optional: Save DOM for debugging
    fs.writeFileSync("./data/dom.json", JSON.stringify(dom, null, 2));

    console.log("🧠 Analyzing full website...");
    const siteData = await analyzeFullSite(page);

    console.log("📝 Generating FULL test cases...");
    const testCases = await generateFullTestCases(siteData, credentials);

    console.log("📄 Test cases saved → data/final-test-cases.json");
    console.log("👉 Please review the file before proceeding.");

    const approved = await askForApproval();

    if (!approved) {
      console.log("❌ User rejected test cases. Edit file and rerun.");
      process.exit(0);
    }

    console.log("⚙️ Generating scripts...");
    await generateScripts(testCases);

    console.log("🚀 Running automation...");
    const result = await runTests();

    saveReport(result);

    console.log("🎉 Execution completed!");
  } catch (err) {
    console.error("❌ ERROR:", err);
  } finally {
    await browser.close();
  }
}

run();
