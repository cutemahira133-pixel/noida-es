const fs = require('fs');
const path = require('path');

const prerenderPath = path.join(__dirname, 'prerender.cjs');
const content = fs.readFileSync(prerenderPath, 'utf8');

const lines = content.split('\n');
console.log('--- SCANNING PRERENDER.CJS FOR META LENGTH ISSUES ---');
lines.forEach((l, idx) => {
  const tMatch = l.match(/title:\s*['"`]([^'"`]+)['"`]/);
  if (tMatch && tMatch[1].length > 65) {
    console.log(`[Line ${idx + 1}] Title (${tMatch[1].length} chars > 65): "${tMatch[1]}"`);
  }
  const dMatch = l.match(/desc:\s*['"`]([^'"`]+)['"`]/);
  if (dMatch && (dMatch[1].length > 160 || dMatch[1].length < 25)) {
    console.log(`[Line ${idx + 1}] Desc (${dMatch[1].length} chars NOT in 25-160): "${dMatch[1]}"`);
  }
});
