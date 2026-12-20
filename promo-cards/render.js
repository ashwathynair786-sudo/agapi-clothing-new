// Renders every card/size to output/. Run: node promo-cards/render.js
const {chromium}=require('playwright');const path=require('path');
const T=process.argv[2]||'template.html', FONT=process.argv[3]||'', P=(T==='template.html'?'celebration-edit':'celebration-edit-b')+(FONT?'-'+FONT:'');
const jobs=[['women','4x5',1350],['women','9x16',1920],['men','4x5',1350],['men','9x16',1920]];
(async()=>{const b=await chromium.launch();
 for(const [c,s,h] of jobs){const p=await b.newPage({viewport:{width:1080,height:h}});
  await p.goto('file://'+path.join(__dirname,T)+`?card=${c}&size=${s}&font=${FONT}`);
  await p.evaluate(async()=>{await window.ready;await document.fonts.ready;});
  await p.screenshot({path:path.join(__dirname,'output',`${P}_${c}_1080x${h}.png`),clip:{x:0,y:0,width:1080,height:h}});
  await p.close();}
 await b.close();})();
