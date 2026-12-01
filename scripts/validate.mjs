// Repository consistency checks. Run from the repo root: node scripts/validate.mjs
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';

const root = process.cwd();
const errors = [];
const read = (path) => readFileSync(join(root, path), 'utf8').replace(/\r\n/g, '\n');
const fail = (file, message) => errors.push(`${file}: ${message}`);

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === '.git') return [];
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });

// Links inside code are examples, not navigation.
const prose = (text) => text.replace(/^ *```[\s\S]*?^ *```/gm, '').replace(/`[^`\n]*`/g, '``');

const slug = (heading) =>
  heading.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');

const anchors = (file) =>
  new Set(
    [...readFileSync(file, 'utf8').replace(/\r/g, '').replace(/^```[\s\S]*?^```/gm, '').matchAll(/^#{1,6} (.+)$/gm)]
      .map((match) => slug(match[1])),
  );

const markdown = walk(root)
  .filter((path) => path.endsWith('.md'))
  .map((path) => relative(root, path).replaceAll('\\', '/'));

for (const file of markdown) {
  for (const [, target] of prose(read(file)).matchAll(/\]\(([^)\s]+)\)/g)) {
    // External URLs are not checked; <placeholders> belong to templates.
    if (/^[a-z]+:/i.test(target) || /%3C|</i.test(target)) continue;
    const [path, anchor] = target.split('#');
    const resolved = path ? resolve(root, dirname(file), path) : join(root, file);
    if (!existsSync(resolved)) fail(file, `broken link ${target}`);
    else if (anchor && statSync(resolved).isFile() && !anchors(resolved).has(anchor))
      fail(file, `missing anchor ${target}`);
  }
}

const skills = readdirSync(join(root, 'skills'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);
const agents = readdirSync(join(root, 'agents')).filter((name) => name !== 'README.md');
const rules = readdirSync(join(root, 'rules'));

for (const name of skills) {
  const file = `skills/${name}/SKILL.md`;
  if (!existsSync(join(root, file))) {
    fail(file, 'file is missing');
    continue;
  }
  const frontMatter = read(file).match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
  if (frontMatter.match(/^name: (.+)$/m)?.[1] !== name) fail(file, 'front matter name must match folder');
  if (!/^description: \S/m.test(frontMatter)) fail(file, 'front matter needs a description');
}

const indexes = [
  ['README.md', [...skills.map((s) => `skills/${s}/SKILL.md`), ...agents.map((a) => `agents/${a}`), ...rules.map((r) => `rules/${r}`)]],
  ['skills/README.md', skills.map((s) => `${s}/SKILL.md`)],
  ['agents/README.md', agents],
];
for (const [file, targets] of indexes) {
  const text = read(file);
  for (const target of targets) if (!text.includes(`(${target})`)) fail(file, `does not list ${target}`);
}

// Advertised counts must match the files on disk.
const counts = [
  [/(\d+) (?:specialized )?(?:multi-)?(?:specialized )?(?:multi-agent |agent )(?:roles|Roles)/g, agents.length, 'roles'],
  [/agent%20roles-(\d+)/g, agents.length, 'roles badge'],
  [/(\d+) (?:reusable |procedural |Reusable )?(?:<code>|`)?SKILL\.md/g, skills.length, 'skills'],
  [/(\d+) reusable\s+<code>SKILL\.md/g, skills.length, 'skills'],
  [/workflows-(\d+)/g, skills.length, 'skills badge'],
  [/(\d+) Core Rules/g, rules.length, 'rules'],
];
for (const file of ['README.md', 'docs/index.html']) {
  const text = read(file);
  for (const [pattern, expected, label] of counts)
    for (const [match, found] of text.matchAll(pattern))
      if (Number(found) !== expected) fail(file, `${label}: "${match.replace(/\s+/g, ' ')}" but there are ${expected}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  console.error(`\n${errors.length} problem(s)`);
  process.exit(1);
}
console.log(`OK: ${markdown.length} Markdown files, ${agents.length} roles, ${skills.length} skills, ${rules.length} rules`);
