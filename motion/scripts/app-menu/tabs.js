const {open,box}=require('./lib');const fs=require('fs');
(async()=>{const {b,p}=await open();const B={};
 for(const [n,l] of [['coffee','قهوة'],['tea','شاي'],['sweets','حلويات']])B[n]=await box(p,p.getByRole('tab',{name:l}));
 await p.getByRole('tab',{name:'شاي'}).click();await p.waitForTimeout(1200);await p.screenshot({path:'out/mtea.png'});
 await p.getByRole('tab',{name:'حلويات'}).click();await p.waitForTimeout(1200);await p.screenshot({path:'out/msweets.png'});
 fs.writeFileSync('out/boxes2.json',JSON.stringify(B));await b.close();})();
