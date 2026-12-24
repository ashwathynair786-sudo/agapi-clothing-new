// node typography/noor-edit/render.js  -> transparent PNG lockups + overview sheet
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const D=__dirname,O=path.join(D,'output');
const COLS={gold:['#e1bc85'],green:['#132519','#b08a4f'],white:['#ffffff','#e1bc85']};
const NAMES={1:'romana-classic',2:'cormorant-script',3:'cinzel-line',4:'bodoni-modern'};
(async()=>{const b=await chromium.launch();const pg=await b.newPage({deviceScaleFactor:2,viewport:{width:1800,height:900}});
for(const v of Object.keys(NAMES))for(const [k,[c,c2]] of Object.entries(COLS)){
 const q=`v=${v}&c=${encodeURIComponent(c)}`+(c2?`&c2=${encodeURIComponent(c2)}`:'');
 await pg.goto('file://'+path.join(D,'lockup.html')+'?'+q);await pg.evaluate(()=>document.fonts.ready);
 await pg.locator('.w').screenshot({path:path.join(O,`noor-edit_${v}-${NAMES[v]}_${k}.png`),omitBackground:true});}
await pg.goto('file://'+path.join(D,'sheet.html'));await pg.evaluate(()=>document.fonts.ready);await pg.waitForTimeout(300);
await pg.setViewportSize({width:1600,height:await pg.evaluate(()=>document.body.scrollHeight)});
await pg.screenshot({path:path.join(O,'noor-edit_typography-sheet.png'),fullPage:true});
await b.close();})();
