const fs = require('fs');
const content = fs.readFileSync('src/features/crm/components/sd_entity-pages.tsx', 'utf8');

const regex = /^(export function|type) (\w+)/gm;
let m;
while ((m = regex.exec(content)) !== null) {
  console.log('Found:', m[2], 'at index', m.index);
}
