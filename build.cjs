// Deploy only public application assets; keep project documentation out of Vercel output.
const fs=require('node:fs');const path=require('node:path');const root=__dirname;const out=path.join(root,'public');fs.mkdirSync(out,{recursive:true});
for(const f of ['index.html','styles.css','app.js','features.js','phrases.js','receipts.js','entry-qr.js','destinations.json','manifest.webmanifest','sw.js','icon-192.png','icon-512.png'])fs.copyFileSync(path.join(root,f),path.join(out,f));
