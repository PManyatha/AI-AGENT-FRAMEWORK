import fs from "fs";

export function saveReport(data) {
  fs.writeFileSync("./reports/results.txt", data);
}