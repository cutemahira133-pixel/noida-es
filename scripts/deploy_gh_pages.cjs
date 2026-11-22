const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const distPath = path.join(__dirname, '..', 'dist');

// Ensure .nojekyll exists
fs.writeFileSync(path.join(distPath, '.nojekyll'), '', 'utf8');

console.log('Deploying dist/ to gh-pages branch on GitHub...');

// Clean existing .git inside dist if any
const distGit = path.join(distPath, '.git');
if (fs.existsSync(distGit)) {
  fs.rmSync(distGit, { recursive: true, force: true });
}

const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();

const commands = [
  'git init',
  'git config user.name "r28818890-coder"',
  'git config user.email "r28818890@gmail.com"',
  'git add .',
  'git commit -m "deploy(gh-pages): 361 pre-rendered static routes on DA 94+ satellite mirror"',
  'git branch -M gh-pages',
  `git remote add origin ${remoteUrl}`,
  'git push -u origin gh-pages --force'
];

try {
  execSync(commands.join(' && '), { cwd: distPath, stdio: 'inherit' });
  console.log('✓ Successfully deployed to gh-pages branch!');
} catch (e) {
  console.error('gh-pages deployment failed:', e.message);
}
