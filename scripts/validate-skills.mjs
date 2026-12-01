// Repo conventions that generic skill linters don't know about.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

process.chdir(join(import.meta.dirname, '..'));

let errors = 0;
const report = (level, file, message) => {
  if (level === 'error') errors++;
  console.log(`::${level} file=${file}::${message}`);
};
const error = (file, message) => report('error', file, message);
const warn = (file, message) => report('warning', file, message);

const readJson = (file) => {
  try {
    return JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    error(file, `Cannot read JSON: ${e.message.replaceAll('\n', ' ')}`);
  }
};

const skills = readdirSync('.').filter((dir) => existsSync(join(dir, 'SKILL.md')));

function checkMarketplace() {
  const file = '.claude-plugin/marketplace.json';
  const plugins = readJson(file)?.plugins;
  if (!Array.isArray(plugins)) return error(file, '`plugins` must be an array');

  const names = plugins.map((p) => p.name);
  for (const name of new Set(names.filter((n, i) => names.indexOf(n) !== i))) {
    error(file, `Duplicate plugin name "${name}"`);
  }

  const listed = plugins.flatMap((p) => p.skills ?? []).map((path) => join(path));
  for (const path of listed) {
    if (!existsSync(join(path, 'SKILL.md'))) error(file, `"${path}" has no SKILL.md`);
  }
  for (const skill of skills.filter((s) => !listed.includes(s))) {
    error(file, `Skill "${skill}" is not listed in any plugin`);
  }
}

// claudelint checks a description only when one exists.
function checkDescription(skill) {
  const file = `${skill}/SKILL.md`;
  const frontmatter = readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
  if (!/^description:\s*(?![\w-]+:)\S/m.test(frontmatter)) error(file, 'Frontmatter needs a `description`');
}

function checkEvals(skill) {
  const file = `${skill}-workspace/evals/evals.json`;
  const json = readJson(file);
  if (!json) return;

  const evals = Array.isArray(json) ? json : json.evals;
  if (!Array.isArray(evals) || evals.length < 3) return error(file, 'Needs at least 3 evals');

  for (const [i, item] of evals.entries()) {
    const label = `Eval ${item?.id ?? `#${i + 1}`}`;
    const missing = ['id', 'prompt', 'expected_output'].filter((k) => !item?.[k]);
    if (missing.length) error(file, `${label} is missing ${missing.join(', ')}`);

    const assertions = item?.assertions ?? [];
    if (assertions.length < 3 || assertions.length > 6) {
      warn(file, `${label} has ${assertions.length} assertions, expected 3-6`);
    }
    const incomplete = assertions.filter((a) => !(a.id && a.description && a.check)).length;
    if (incomplete) warn(file, `${label} has ${incomplete} assertions missing id, description or check`);
  }
}

function checkTriggerEvals(skill) {
  const file = `${skill}-workspace/trigger-evals.json`;
  if (!existsSync(file)) return warn(`${skill}/SKILL.md`, `Missing ${file}`);

  const cases = readJson(file);
  if (!cases) return;
  if (!Array.isArray(cases) || cases.length < 10) return error(file, 'Needs at least 10 cases');
  if (cases.some((c) => !c.query || typeof c.should_trigger !== 'boolean')) {
    error(file, 'Every case needs `query` and a boolean `should_trigger`');
  }
  if (new Set(cases.map((c) => c.should_trigger)).size < 2) {
    error(file, 'Needs both triggering and non-triggering cases');
  }
}

const listFiles = (dir) =>
  readdirSync(dir, { recursive: true })
    .filter((path) => statSync(join(dir, path)).isFile() && !path.endsWith('.DS_Store'))
    .sort();

function checkPackage(skill) {
  const archive = `${skill}-workspace/${skill}.skill`;
  const fix = `Repackage: rm -f ${archive} && cd ${skill} && zip -r ../${archive} .`;
  if (!existsSync(archive)) return error(`${skill}/SKILL.md`, `Missing ${archive}. ${fix}`);

  const tmp = mkdtempSync(join(tmpdir(), 'skill-'));
  try {
    execFileSync('unzip', ['-q', archive, '-d', tmp]);
    // Some archives wrap their content in a top-level skill folder.
    const root = existsSync(join(tmp, 'SKILL.md')) ? tmp : join(tmp, skill);
    const packed = existsSync(root) ? listFiles(root) : [];
    const source = listFiles(skill);
    const stale = [...new Set([...packed, ...source])].filter(
      (path) =>
        !packed.includes(path) ||
        !source.includes(path) ||
        !readFileSync(join(root, path)).equals(readFileSync(join(skill, path))),
    );
    if (stale.length) error(archive, `Stale package (${stale.join(', ')}). ${fix}`);
  } catch (e) {
    error(archive, `Cannot check package: ${e.message.replaceAll('\n', ' ')}`);
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

checkMarketplace();
for (const skill of skills) {
  checkDescription(skill);
  checkEvals(skill);
  checkTriggerEvals(skill);
  checkPackage(skill);
}

console.log(`Checked ${skills.length} skills: ${errors} errors`);
process.exitCode = errors ? 1 : 0;
