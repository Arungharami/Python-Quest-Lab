/* Runs without access to DOM or browser localStorage. Hosting is static and CSP limits network to same-origin assets. */
let runtime;
self.onmessage=async ({data})=>{
  if(data?.kind!=='run')return;
  let size=0;
  const send=(kind,text)=>{const value=String(text);size+=value.length;if(size>16000)throw new Error('Output limit reached. Try fewer print calls.');self.postMessage({kind,text:value});};
  try{
    if(!runtime){
      importScripts('/runtime/pyodide.js');
      runtime=await loadPyodide({indexURL:'/runtime/'});
    }
    self.postMessage({kind:'ready'});
    const lines=String(data.input||'').split('\n');
    runtime.setStdin({stdin:()=>lines.length?lines.shift():undefined});
    runtime.setStdout({batched:s=>send('stdout',s)});
    runtime.setStderr({batched:s=>send('stderr',s)});
    await runtime.runPythonAsync(String(data.code));
    self.postMessage({kind:'done'});
  }catch(e){self.postMessage({kind:'error',text:String(e).slice(0,4000)});}
};
