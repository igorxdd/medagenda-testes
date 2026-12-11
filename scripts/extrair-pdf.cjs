const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const tools=path.join(__dirname,'../.runtime/test-tools/node_modules');
(async()=>{
 const {DOMMatrix,ImageData,Path2D}=require(path.join(tools,'@napi-rs/canvas'));
 Object.assign(globalThis,{DOMMatrix,ImageData,Path2D});
 const {getDocument}=await import(pathToFileURL(path.join(tools,'pdfjs-dist/legacy/build/pdf.mjs')).href);
 const saida=[];
 for(const file of process.argv.slice(2)){
  const pdf=await getDocument({data:new Uint8Array(fs.readFileSync(file)),disableFontFace:true,useSystemFonts:false,standardFontDataUrl:path.join(tools,'pdfjs-dist/standard_fonts').replaceAll('\\','/')+'/'}).promise;
  const paginas=[];for(let n=1;n<=pdf.numPages;n++){const p=await pdf.getPage(n),t=await p.getTextContent();paginas.push({pagina:n,texto:t.items.map(i=>i.str+(i.hasEOL?'\n':' ')).join('')});}
  saida.push({arquivo:path.basename(file),paginas});
 }
 console.log(JSON.stringify(saida,null,2));
})().catch(e=>{console.error(e);process.exitCode=1});
