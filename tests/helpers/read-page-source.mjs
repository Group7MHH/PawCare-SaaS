import {readFileSync} from 'node:fs';
import {resolve,dirname,relative,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../../',import.meta.url));
// Source-based regression checks inspect the page plus its own feature components.
// Follow real imports, not unrelated shared UI modules, so checks retain their scope.
export function readPageSource(path){
 const seen=new Set();
 function readTree(file){
  if(seen.has(file))return '';
  seen.add(file);
  const source=readFileSync(file,'utf8');
  const children=[];
  for(const match of source.matchAll(/^import\s+[^\n]+?\s+from\s+['"](\.[^'"]+)['"];?$/gm)){
   const target=resolve(dirname(file),match[1]+(match[1].endsWith('.tsx')?'':'.tsx'));
   const rel=relative(root,target).split(sep).join('/');
   if(/^frontend\/src\/components\/[^/]+\/[^/]+\.tsx$/.test(rel))children.push(readTree(target));
  }
  return [source,...children].join('\n');
 }
 return readTree(resolve(root,path));
}
