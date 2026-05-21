import { execSync } from 'child_process';

const log = (msg) => console.log(`\x1b[36m[Git Sync]\x1b[0m ${msg}`);
const warn = (msg) => console.warn(`\x1b[33m[Git Sync Warning]\x1b[0m ${msg}`);

try {
  // Check if git is working
  let gitVersion;
  try {
    gitVersion = execSync('git --version', { encoding: 'utf8' }).trim();
  } catch (e) {
    warn("Git executable not found in standard PATH. Skipping automatic sync.");
    process.exit(0);
  }

  log(`Using ${gitVersion}`);

  // Check git status
  const status = execSync('git status --porcelain', { encoding: 'utf8' }).trim();
  
  if (!status) {
    log("No changes detected. Working directory clean.");
    process.exit(0);
  }

  log("Changes detected! Staging files...");
  execSync('git add .');

  const timestamp = new Date().toLocaleString('pt-BR', { timeZoneName: 'short' });
  const commitMsg = `auto: Sync dev session at ${timestamp}`;
  
  log(`Committing changes: "${commitMsg}"`);
  execSync(`git commit -m "${commitMsg}"`);

  log("Pushing to remote GitHub repository...");
  // Run git push, allowing standard inherit output
  try {
    execSync('git push origin main', { stdio: 'inherit' });
    log("\x1b[32mSync completed successfully!\x1b[0m");
  } catch (pushErr) {
    warn(`Push failed: ${pushErr.message}. Offline or remote changes?`);
  }
} catch (error) {
  warn(`Automatic sync encountered an error: ${error.message}`);
}

// Always exit with 0 to ensure the dev server starts regardless of sync success
log("Continuing to launch Vite dev server...");
process.exit(0);
