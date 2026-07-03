const fs = require('fs');
const path = require('path');

const skillDirs = [
  'C:/Users/esfar/.agents/skills',
  'C:/Users/esfar/.claude/skills',
  'C:/Users/esfar/AppData/Roaming/Code/User/globalStorage/moonshot-ai.kimi-code/bin/kimi/_internal/kimi_cli/skills',
];

function parseFrontmatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  const fm = match[1];
  const data = {};
  const lines = fm.split('\n');
  let currentKey = null;
  for (const line of lines) {
    const keyValue = line.match(/^(\w+):\s*(.*)$/);
    if (keyValue) {
      currentKey = keyValue[1];
      data[currentKey] = keyValue[2].trim();
    } else if (currentKey && line.startsWith('  ')) {
      data[currentKey] += ' ' + line.trim();
    }
  }
  return data;
}

function collectSkills(dir, scope) {
  const skills = [];
  if (!fs.existsSync(dir)) return skills;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const skillPath = path.join(dir, entry.name, 'SKILL.md');
      if (fs.existsSync(skillPath)) {
        const content = fs.readFileSync(skillPath, 'utf-8');
        const fm = parseFrontmatter(content);
        if (fm && fm.name) {
          skills.push({
            scope,
            name: fm.name,
            slug: entry.name,
            path: skillPath,
            description: (fm.description || '').replace(/\s+/g, ' ').trim(),
          });
        }
      }
    }
  }
  return skills;
}

const allSkills = [
  ...collectSkills(skillDirs[0], 'User'),
  ...collectSkills(skillDirs[1], 'User'),
  ...collectSkills(skillDirs[2], 'Built-in'),
];

// Sort by scope then name
allSkills.sort((a, b) => {
  if (a.scope !== b.scope) return a.scope.localeCompare(b.scope);
  return a.name.localeCompare(b.name);
});

let md = `# Available Agent Skills\n\n`;
md += `> Auto-generated on ${new Date().toISOString().split('T')[0]}\n\n`;
md += `This catalog lists all skills installed on this machine.\n`;
md += `Agents should invoke relevant skills before starting work on a task.\n\n`;

let currentScope = null;
for (const skill of allSkills) {
  if (skill.scope !== currentScope) {
    currentScope = skill.scope;
    md += `## ${currentScope} Skills\n\n`;
  }
  md += `### ${skill.name}\n\n`;
  md += `- **Slug:** \`${skill.slug}\`\n`;
  md += `- **Path:** \`${skill.path}\`\n`;
  md += `- **Description:** ${skill.description}\n\n`;
}

const outputPath = path.join(__dirname, '..', 'SKILLS.md');
fs.writeFileSync(outputPath, md);
console.log(`Wrote ${allSkills.length} skills to ${outputPath}`);
