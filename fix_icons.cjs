const fs = require('fs');

function replaceInFile(filepath, replacements) {
  let content = fs.readFileSync(filepath, 'utf8');
  for (const [search, replace] of replacements) {
    content = content.split(search).join(replace);
  }
  fs.writeFileSync(filepath, content);
}

replaceInFile('src/components/FooterSection.tsx', [
  ['Linkedin', 'Globe'],
  ['Instagram', 'Camera'],
  ['Facebook', 'Users'],
  ['Twitter', 'MessageSquare'],
]);

replaceInFile('src/components/TeamSection.tsx', [
  ['Linkedin', 'Globe'],
  ['Instagram', 'Camera'],
  ['Facebook', 'Users'],
  ['Twitter', 'MessageSquare'],
]);
