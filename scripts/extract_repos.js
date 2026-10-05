const fs = require("fs");

function getRepos(filePath) {
  if (!fs.existsSync(filePath)) return [];
  const html = fs.readFileSync(filePath, "utf8");
  const re = /href="\/Jolly-Junior-main\/([^"/?#]+)"/g;
  const names = new Set();
  let match;
  while ((match = re.exec(html)) !== null) {
    const name = match[1];
    if (!["following", "followers", "stars", "repositories", "projects", "packages", "sponsors", "tab"].includes(name)) {
      names.add(name);
    }
  }
  return Array.from(names);
}

const repos = getRepos("C:/Users/J-J/.gemini/antigravity/brain/d1fe12a9-042b-4eca-befb-357205f55c5e/.system_generated/steps/1166/content.md");
console.log("Current Repos on GitHub:", repos);
