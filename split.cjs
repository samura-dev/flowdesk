const fs = require('fs');

const content = fs.readFileSync('src/features/crm/components/sd_entity-pages.tsx', 'utf8');

const regex = /^(export function|type) (\w+)/gm;
let m;
let matches = [];
while ((m = regex.exec(content)) !== null) {
  matches.push({ type: m[1], name: m[2], index: m.index });
}

let sharedHeader = content.substring(0, matches[0].index);

// Find orphaned types (like sd_BaseSectionProps) and add them to sharedHeader
for (let i = 0; i < matches.length; i++) {
  const match = matches[i];
  if (match.type === 'type') {
    const isPropsType = i + 1 < matches.length && matches[i+1].type === 'export function' && match.name === matches[i+1].name + 'Props';
    if (!isPropsType) {
      const end = i + 1 < matches.length ? matches[i+1].index : content.length;
      sharedHeader += '\n' + content.substring(match.index, end);
    }
  }
}

// Convert sharedHeader to allow export
sharedHeader = sharedHeader.replace(/^export type/gm, 'type');
sharedHeader = sharedHeader.replace(/^type/gm, 'export type');
sharedHeader = sharedHeader.replace(/^const/gm, 'export const');

fs.writeFileSync('src/features/crm/components/sd_shared.ts', sharedHeader);

for (let i = 0; i < matches.length; i++) {
  const match = matches[i];
  if (match.type === 'export function') {
    const end = i + 1 < matches.length ? matches[i+1].index : content.length;
    let componentContent = content.substring(match.index, end);
    
    let typeContent = '';
    if (i > 0 && matches[i-1].type === 'type' && matches[i-1].name === match.name + 'Props') {
       typeContent = content.substring(matches[i-1].index, match.index);
    }
    
    let filename = match.name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase() + '.tsx';
    
    // For components we import from sd_shared instead of redefining!
    // But generating imports dynamically is hard. We can just inject ALL imports at the top
    const allImports = sharedHeader.match(/^import .*/gm).join('\n');
    let localSharedHeader = allImports + '\n\nimport { sd_sortSpring, sd_tableRowClassName, sd_getSortMotionClassName, sd_BaseSectionProps } from "./sd_shared";\n\n';
    
    fs.writeFileSync('src/features/crm/components/' + filename, localSharedHeader + typeContent + componentContent);
    console.log('Saved', filename);
  }
}

fs.writeFileSync('src/features/crm/components/sd_entity-pages.tsx.bak', content);
