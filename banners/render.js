// Renders both banners to output/. Run: node banners/render.js
const {chromium}=require('playwright');const path=require('path');const {execFileSync}=require('child_process');
const jobs=[['desktop',2000,678],['mobile',1334,2000]];
(async()=>{const b=await chromium.launch();
 for(const [v,w,h] of jobs){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:2});
  await p.goto('file://'+path.join(__dirname,'banner.html')+'?v='+v);
  await p.evaluate(async()=>{await window.ready;await document.fonts.ready;});
  const out=path.join(__dirname,'output',`celebration-edit-banner_${v}_${w}x${h}.png`);
  await p.screenshot({path:out,clip:{x:0,y:0,width:w,height:h}});
  execFileSync('python3',['-c',`from PIL import Image,ImageFilter
im=Image.open(${JSON.stringify(out)}).convert('RGB').resize((${w},${h}),Image.LANCZOS)
im.filter(ImageFilter.UnsharpMask(radius=0.8,percent=30,threshold=2)).save(${JSON.stringify(out)},optimize=True)`]);
  await p.close();}
 await b.close();})();
