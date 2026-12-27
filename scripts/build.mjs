import {cp,mkdir,rm,access} from 'node:fs/promises';
await rm('dist',{recursive:true,force:true});
await cp('public','dist',{recursive:true});
await mkdir('dist/runtime',{recursive:true});
for(const file of ['pyodide.js','pyodide.asm.js','pyodide.asm.wasm','python_stdlib.zip','pyodide-lock.json']){
  await access('node_modules/pyodide/'+file);
  await cp('node_modules/pyodide/'+file,'dist/runtime/'+file);
}
console.log('Static learning platform built; Python runtime bundled locally.');
