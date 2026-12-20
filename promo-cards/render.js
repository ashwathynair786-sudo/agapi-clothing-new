// Renders every card/size to output/. Run: node promo-cards/render.js
const {chromium}=require('playwright');const path=require('path');
const T=process.argv[2]||'template.html', FONT=process.argv[3]||'', P=(T==='template.html'?'celebration-edit':'celebration-edit-b')+(FONT?'-'+FONT:'');
const jobs=[['women','4x5',1350],['women','9x16',1920],['men','4x5',1350],['men','9x16',1920]];
(async()=>{const b=await chromium.launch();
 for(const [c,s,h] of jobs){const p=await b.newPage({viewport:{width:1080,height:h},deviceScaleFactor:2});
  await p.goto('file://'+path.join(__dirname,T)+`?card=${c}&size=${s}&font=${FONT}`);
  await p.evaluate(async()=>{await window.ready;await document.fonts.ready;});
  // render at 2x, then downsample with Lanczos for crisper photos and text
  const out=path.join(__dirname,'output',`${P}_${c}_1080x${h}.png`);
  await p.screenshot({path:out,clip:{x:0,y:0,width:1080,height:h}});
  require('child_process').execFileSync('python3',['-c',`from PIL import Image,ImageFilter
im=Image.open(${JSON.stringify(out)}).convert('RGB').resize((1080,${h}),Image.LANCZOS)
im.filter(ImageFilter.UnsharpMask(radius=0.8,percent=35,threshold=2)).save(${JSON.stringify(out)},optimize=True)`]);
  await p.close();}
 await b.close();})();
