import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const root=fileURLToPath(new URL('../',import.meta.url));
const require=createRequire(path.join(process.env.REPORT_DEPENDENCIES||root,'package.json'));
const {chromium}=require('playwright');
const mermaid=require.resolve('mermaid/dist/mermaid.min.js');
const manifest=JSON.parse(await fs.readFile(path.join(root,'docs/diagrams/manifest.json'),'utf8'));
const output=path.join(root,'docs/assets/diagrams-current');await fs.mkdir(output,{recursive:true});
const only=process.env.DIAGRAM_ONLY;
const browser=await chromium.launch({channel:'chrome',headless:true});const results=[];
try{
 const page=await browser.newPage({viewport:{width:1800,height:1200},deviceScaleFactor:1.5});
 await page.setContent('<html><meta charset="utf-8"><body style="margin:0;background:white"><div id="canvas" style="display:inline-block;padding:24px;background:white"></div></body></html>');
 await page.addScriptTag({path:mermaid});
 await page.evaluate(()=>mermaid.initialize({startOnLoad:false,securityLevel:'loose',theme:'base',htmlLabels:false,themeVariables:{fontFamily:'Arial',fontSize:'16px',primaryColor:'#e8f1f8',primaryTextColor:'#12304e',primaryBorderColor:'#2d5d7b',lineColor:'#476278'},flowchart:{htmlLabels:false,useMaxWidth:false},class:{htmlLabels:false,useMaxWidth:false},er:{useMaxWidth:false}}));
 for(const item of manifest.filter(item=>item.format!=='plantuml'&&(!only||item.name.startsWith(only)))){
  try{
   const source=await fs.readFile(path.join(root,'docs/diagrams',item.name+'.mmd'),'utf8');
   const result=await page.evaluate(async ({source,id})=>{
    document.getElementById('canvas').innerHTML='';
    const {svg}=await mermaid.render(id,source);document.getElementById('canvas').innerHTML=svg;
    const el=document.querySelector('#canvas svg');el.style.maxWidth='none';const vb=el.viewBox.baseVal;
    el.setAttribute('width',String(Math.ceil(vb.width)));el.setAttribute('height',String(Math.ceil(vb.height)));
    await document.fonts.ready;return {svg:el.outerHTML,width:vb.width,height:vb.height};
   },{source,id:'diagram'+results.length});
   await fs.writeFile(path.join(output,item.name+'.svg'),result.svg);
   await page.locator('#canvas').screenshot({path:path.join(output,item.name+'.png'),timeout:20000});
   results.push({...item,status:'ok',width:result.width,height:result.height});console.log('OK '+item.name);
  }catch(error){results.push({...item,status:'error',message:String(error)});console.log('ERROR '+item.name+' '+String(error).slice(0,280));}
 }
}finally{await browser.close();}
let verification=results;
if(only){const previous=JSON.parse(await fs.readFile(path.join(output,'verification.json'),'utf8'));verification=[...previous.filter(x=>!results.some(y=>y.name===x.name)),...results];}
await fs.writeFile(path.join(output,'verification.json'),JSON.stringify(verification,null,2));
if(results.some(x=>x.status!=='ok'))process.exitCode=1;
