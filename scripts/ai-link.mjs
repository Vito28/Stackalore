// Points every agent tool at the single source in .ai/ by creating symlinks:
//
//   AGENTS.md, CLAUDE.md            -> .ai/guidelines/AGENTS.md
//   .claude/rules/<rule>.md         -> .ai/rules/<rule>.md
//   .claude/skills/<skill>/         -> .ai/skills/<skill>/
//   .agents/skills/<skill>/         -> .ai/skills/<skill>/   (Codex)
//
//   node scripts/ai-link.mjs           create or repair the links, remove stale ones
//   node scripts/ai-link.mjs --check   only report; exits 1 when something is out of sync
//
// Run it after adding, renaming or removing a skill or rule in .ai/.
// It never overwrites a real file or folder. A plain text file holding the
// link target (what git checks out on Windows without core.symlinks) is
// replaced by the real link.
import { existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, readlinkSync, rmSync, symlinkSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const checkOnly = process.argv.includes('--check');

const ai = (...parts) => join(root, '.ai', ...parts);
const skills = readdirSync(ai('skills'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory() && existsSync(ai('skills', entry.name, 'SKILL.md')))
  .map((entry) => entry.name);
const rules = readdirSync(ai('rules')).filter((name) => name.endsWith('.md'));

/** Folders whose symlinks this script owns; anything else in them is left alone. */
const managedDirs = ['.claude/rules', '.claude/skills', '.agents/skills'];

/** link path (from root) -> target path (from root) */
const wanted = new Map([
  ['AGENTS.md', '.ai/guidelines/AGENTS.md'],
  ['CLAUDE.md', '.ai/guidelines/AGENTS.md'],
  ...rules.map((rule) => [`.claude/rules/${rule}`, `.ai/rules/${rule}`]),
  ...skills.flatMap((skill) => [
    [`.claude/skills/${skill}`, `.ai/skills/${skill}`],
    [`.agents/skills/${skill}`, `.ai/skills/${skill}`],
  ]),
]);

const problems = [];
let changed = 0;

function linkState(linkPath, target) {
  let stat;
  try {
    stat = lstatSync(linkPath);
  } catch {
    return 'missing';
  }
  if (stat.isSymbolicLink()) return readlinkSync(linkPath).replaceAll('\\', '/') === target ? 'ok' : 'wrong';
  // Windows checkout without core.symlinks: the link became a small text file with the target in it.
  if (stat.isFile() && stat.size < 512 && readFileSync(linkPath, 'utf8').trim() === target) return 'text';
  return 'real';
}

for (const [link, targetFromRoot] of wanted) {
  const linkPath = join(root, link);
  const target = relative(dirname(linkPath), join(root, targetFromRoot)).replaceAll('\\', '/');
  const state = linkState(linkPath, target);
  if (state === 'ok') continue;
  if (state === 'real') {
    problems.push(`${link} is a real file or folder; move its content into ${targetFromRoot}, delete it, then run again`);
    continue;
  }
  if (checkOnly) {
    problems.push(`${link} ${state === 'missing' ? 'is missing' : 'does not point to ' + targetFromRoot}`);
    continue;
  }
  if (state !== 'missing') rmSync(linkPath);
  mkdirSync(dirname(linkPath), { recursive: true });
  try {
    symlinkSync(target, linkPath, lstatSync(join(root, targetFromRoot)).isDirectory() ? 'dir' : 'file');
  } catch (error) {
    if (error.code === 'EPERM') {
      console.error(
        'Cannot create symlinks. On Windows: turn on Developer Mode (Settings → System → For developers),\n' +
          'run `git config core.symlinks true`, then run `npm run ai:link` again.',
      );
      process.exit(1);
    }
    throw error;
  }
  console.log(`linked  ${link} -> ${target}`);
  changed++;
}

// Symlinks left behind by a renamed or removed skill/rule.
for (const dir of managedDirs) {
  const dirPath = join(root, dir);
  if (!existsSync(dirPath)) continue;
  for (const name of readdirSync(dirPath)) {
    const link = `${dir}/${name}`;
    if (wanted.has(link) || !lstatSync(join(dirPath, name)).isSymbolicLink()) continue;
    if (checkOnly) {
      problems.push(`${link} is a stale link`);
      continue;
    }
    rmSync(join(dirPath, name));
    console.log(`removed ${link} (stale)`);
    changed++;
  }
}

if (problems.length > 0) {
  for (const problem of problems) console.error(`✗ ${problem}`);
  process.exit(1);
}
console.log(checkOnly ? 'All agent links are in sync.' : `Done: ${changed} change(s), ${skills.length} skills, ${rules.length} rules.`);
