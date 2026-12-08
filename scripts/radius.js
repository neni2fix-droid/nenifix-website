const fs=require('fs'),path=require('path');
const root=path.join(process.cwd(),'public');
const files=[];(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);e.isDirectory()?w(p):e.name.endsWith('.html')&&files.push(p);}})(root);
let n=0;
for(const f of files){
  const out=fs.readFileSync(f,'utf8').split(/\r?\n/).map(l=>{
    if(l.includes('rounded-full')&&(/px-7 py-3/.test(l)||/px-6 py-2\.5/.test(l)||/id="mobile-toggle"/.test(l))){n++;return l.split('rounded-full').join('rounded-lg');}
    return l;
  }).join('\n');
  fs.writeFileSync(f,out);
}
console.log('outline/icon buttons moved to 8px radius:',n);
