const imageInput=document.getElementById('image');
const ocrButton=document.getElementById('ocr');
const output=document.getElementById('ocrText');
const progress=document.getElementById('ocrStatus');
ocrButton.addEventListener('click',async()=>{
 if(document.getElementById('readPdf').disabled||document.getElementById('aiExtract').disabled){progress.textContent='Wait for the current extraction.';return;}
 const files=Array.from(imageInput.files); const file=files[0];
 if(!file||!/^image\//.test(file.type)){progress.textContent='Select an image first.';return;}
 if(files.length>10||files.some(f=>!f.type.startsWith('image/')||f.size>20*1024*1024)){progress.textContent='Image exceeds 20 MB.';return;}
 if(!globalThis.Tesseract){progress.textContent='OCR library missing. Build the extension first.';return;}
 let worker;ocrButton.disabled=true;output.value='';
 try{
 worker=await Tesseract.createWorker(['eng','ben'],1,{workerPath:chrome.runtime.getURL('vendor/worker.min.js'),corePath:chrome.runtime.getURL('vendor'),workerBlobURL:false,logger:m=>{progress.textContent=m.status+' '+Math.round((m.progress||0)*100)+'%';}});
 const texts=[]; for(const f of files){const result=await worker.recognize(f);texts.push(result.data.text);} output.value=texts.join('\n\n');
 progress.textContent='OCR complete. Review extracted text before using it.';
 }catch(e){progress.textContent='OCR failed: '+e.message;}
 finally{try{if(worker)await worker.terminate();}finally{ocrButton.disabled=false;}}
});
