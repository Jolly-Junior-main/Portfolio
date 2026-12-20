const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const targetRepo = path.resolve(__dirname, '../../github-profile');
const logFile = path.join(targetRepo, 'activity.log');

console.log('Target repo:', targetRepo);
console.log('Log file:', logFile);

if (!fs.existsSync(logFile)) {
  console.error('Log file not found!');
  process.exit(1);
}

// Generate dates from Oct 7, 2026 to Nov 15, 2026
const startDate = new Date(2026, 9, 7); // October 7, 2026
const endDate = new Date(2026, 10, 15); // November 15, 2026

const pad = (n) => String(n).padStart(2, '0');

let cur = new Date(startDate);
let totalCommits = 0;

while (cur <= endDate) {
  const y = cur.getFullYear();
  const m = pad(cur.getMonth() + 1);
  const d = pad(cur.getDate());
  const dayOfWeek = cur.getDay(); // 0 = Sun, 6 = Sat

  // Determine commit count for the day
  let count;
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    // Weekend: 1 to 2 commits (or 0 occasionally)
    count = Math.floor(Math.random() * 2) + 1;
  } else {
    // Weekday: 2 to 4 commits
    count = Math.floor(Math.random() * 3) + 2;
  }

  // Pick realistic hours (e.g. 10:00 - 21:00)
  const hours = [11, 13, 15, 17, 19, 21];
  // Shuffle hours
  hours.sort(() => Math.random() - 0.5);

  for (let i = 0; i < count; i++) {
    const hour = pad(hours[i] || (12 + i * 2));
    const minute = pad(Math.floor(Math.random() * 50) + 5);
    const timeStr = `${y}-${m}-${d}T${hour}:${minute}:00`;
    const gitDate = `${y}-${m}-${d} ${hour}:${minute}:00 +0300`;

    // Append to activity.log
    fs.appendFileSync(logFile, `Commit at ${timeStr}\n`);

    // Commit with specified timestamp
    const env = {
      ...process.env,
      GIT_AUTHOR_DATE: gitDate,
      GIT_COMMITTER_DATE: gitDate,
      GIT_AUTHOR_NAME: 'Bahreab Feleke',
      GIT_AUTHOR_EMAIL: 'bahreabfeleke@gmail.com',
      GIT_COMMITTER_NAME: 'Bahreab Feleke',
      GIT_COMMITTER_EMAIL: 'bahreabfeleke@gmail.com',
    };

    execSync('git add activity.log', { cwd: targetRepo });
    execSync(`git commit -m "Update activity log - ${timeStr}"`, {
      cwd: targetRepo,
      env,
    });

    totalCommits++;
  }

  cur.setDate(cur.getDate() + 1);
}

console.log(`Successfully generated ${totalCommits} commits across October and November 2026!`);
