// Usage: node set-code.mjs "the code"   -> writes its SHA-256 into gate.js
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync} from 'node:fs';
const code=(process.argv[2]||'').trim().toLowerCase().replace(/\s+/g,' ');
if(!code){console.error('Usage: node set-code.mjs "code"');process.exit(1)}
const h=createHash('sha256').update(code).digest('hex');
const f=new URL('./gate.js',import.meta.url);
writeFileSync(f,readFileSync(f,'utf8').replace(/var HASH="[^"]*";/,`var HASH="${h}";`));
console.log('gate.js updated, hash',h);
