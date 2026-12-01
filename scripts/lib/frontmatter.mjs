// Reads the front matter used by this repository: `key: value` lines plus one level of nesting.
// It is not a general YAML parser.
export function parseFrontMatter(text) {
  const normalized = text.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return { data: null, body: normalized };

  const data = {};
  let parent = null;
  for (const line of match[1].split('\n')) {
    const entry = line.match(/^( *)([\w-]+):(?: +(.*))?$/);
    if (!entry) continue;
    const [, indent, key, value] = entry;
    if (indent) {
      if (parent) data[parent][key] = value;
    } else if (value === undefined) {
      data[key] = {};
      parent = key;
    } else {
      data[key] = value;
      parent = null;
    }
  }
  return { data, body: normalized.slice(match[0].length) };
}

// Model classes from least to most capable. `frontier` is left out on purpose:
// nothing may default to it, because it can cost extra and needs the user's approval.
export const MODEL_CLASSES = ['light', 'standard', 'deep'];
