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

const p1 = getRepos("C:/Users/J-J/.gemini/antigravity/brain/d1fe12a9-042b-4eca-befb-357205f55c5e/.system_generated/steps/1035/content.md");
const p2 = getRepos("C:/Users/J-J/.gemini/antigravity/brain/d1fe12a9-042b-4eca-befb-357205f55c5e/.system_generated/steps/1049/content.md");

const all = Array.from(new Set([...p1, ...p2]));
console.log("Total unique repos:", all.length);
console.log("All repos:", JSON.stringify(all, null, 2));
