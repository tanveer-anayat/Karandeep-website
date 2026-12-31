import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.dirname(fileURLToPath(import.meta.url));
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const header=read('src/partials/header.html');
const footer=read('src/partials/footer.html');
for(const file of fs.readdirSync(path.join(root,'src/pages')).filter(f=>f.endsWith('.html'))){
 let nav=header; const active=file==='contact.html'?'contact.html':file==='index.html'?'index.html':'blog.html';
 nav=nav.replace(`href="${active}"`, `href="${active}" aria-current="page"`);
 const page=read('src/pages/'+file).replace('<!-- SHARED_HEADER -->',()=>nav).replace('<!-- SHARED_FOOTER -->',()=>footer);
 fs.writeFileSync(path.join(root,file),page);
}
console.log('Static HTML generated.');
