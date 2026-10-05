const fs = require("fs");
const path = "C:/Users/J-J/.gemini/antigravity/brain/d1fe12a9-042b-4eca-befb-357205f55c5e/.system_generated/steps/1174/content.md";
const html = fs.readFileSync(path, "utf8");

const fileMatches = [...html.matchAll(/class="react-directory-filename-cell[\s\S]*?href="\/Jolly-Junior-main\/dfih-Fullstack-UI-UX\/[^"]*\/([^"]+)"/g)].map(m => m[1]);
console.log("Files in repo:", fileMatches);

const aboutMatch = html.match(/class="f4 my-3">([\s\S]*?)<\/p>/);
console.log("About summary:", aboutMatch ? aboutMatch[1].trim() : "None");
