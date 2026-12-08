const fs=require('fs'),path=require('path');
const root=path.join(process.cwd(),'public');
const files=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);e.isDirectory()?w(p):e.name.endsWith('.html')&&files.push(p);}})(root);
const subs=[['font-family="Manrope, sans-serif"','font-family="Geist, sans-serif"'],['font-family="IBM Plex Mono, monospace"','font-family="Geist Mono, monospace"']];
let n=0;
for(const f of files){let s=fs.readFileSync(f,'utf8');for(const [a,b] of subs){const c=s.split(a).length-1;n+=c;s=s.split(a).join(b);}fs.writeFileSync(f,s);}
console.log('svg text runs repointed:',n);
