// Ishlatish: papkada  `node make-version.js 1.2.0 "Nima o'zgardi"`  -> version.json ni yangilaydi (build avtomatik +1)
const fs=require('fs'),c=require('crypto');
const v=JSON.parse(fs.readFileSync('version.json','utf8'));
v.version=process.argv[2]||v.version;v.notes=process.argv[3]||v.notes;v.build=(v.build||0)+1;
for(const n of ['ui.css','ui.html','game.js','assets.js']){const b=fs.readFileSync(n);v.files[n]={sha256:c.createHash('sha256').update(b).digest('hex'),size:b.length}}
fs.writeFileSync('version.json',JSON.stringify(v,null,1));console.log('build',v.build,v.version);
