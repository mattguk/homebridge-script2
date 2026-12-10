'use strict';
const {execFileSync}=require('node:child_process');
const assert=require('node:assert/strict');
// npm 12 prints an object keyed by package name; earlier npm prints an array.
const packed=JSON.parse(execFileSync('npm',['pack','--dry-run','--ignore-scripts','--json'],{encoding:'utf8'}));
const pack=Array.isArray(packed)?packed[0]:Object.values(packed)[0];
const files=new Set(pack.files.map(f=>f.path));
for(const file of ['index.js','lib/safety.js','homebridge-ui/server.js','homebridge-ui/public/index.html','homebridge-ui/public/index.js','homebridge-ui/public/validation.js','homebridge-ui/public/config-utils.js','homebridge-ui/public/style.css','config.schema.json','README.md','MIGRATION.md','CHANGELOG.md','LICENSE','assets/homebridge-script2-icon.png']) assert.ok(files.has(file),`Missing ${file}`);
for(const file of files) assert.ok(!/^(test|scripts|releases|\.github)\//.test(file),`Unnecessary packaged file ${file}`);
console.log(`Package content verified: ${files.size} files.`);
