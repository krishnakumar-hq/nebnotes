import fs from 'node:fs';

const requiredBrowsers = ['chromium', 'firefox', 'webkit'];
const playwrightConfig = fs.readFileSync('playwright.config.ts', 'utf8');
const projectsBlock = playwrightConfig.match(/projects\\s*:\\s*\\[([\\s\\S]*?)\\]\\s*,/);

if (!projectsBlock) {
  throw new Error('Priority 4 must declare an explicit Playwright projects array.');
}

const configuredProjects = [...projectsBlock[1].matchAll(/\\bname\\s*:\\s*['"]([^'"]+)['"]/g)]
  .map((match) => match[1]);

for (const browser of requiredBrowsers) {
  const count = configuredProjects.filter((project) => project === browser).length;
  if (count !== 1) {
    throw new Error(`Required Playwright project "${browser}" must be configured exactly once; found ${count}.`);
  }
}

const workflow = fs.readFileSync('.github/workflows/priority4-quality-gates.yml', 'utf8');
const matrixContract = /browser:\\s*\\$\\{\\{\\s*fromJSON\\(needs\\.contracts\\.outputs\\.browsers\\)\\s*\\}\\}/;
if (!matrixContract.test(workflow)) {
  throw new Error('Priority 4 matrix must consume this script\'s validated browser list.');
}

const output = `browsers=${JSON.stringify(requiredBrowsers)}\\n`;
if (process.env.GITHUB_OUTPUT) {
  fs.appendFileSync(process.env.GITHUB_OUTPUT, output);
}
console.log(`Verified mandatory Priority 4 browser projects: ${requiredBrowsers.join(', ')}`);
