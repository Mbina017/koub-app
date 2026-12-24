const {chromium}=require('playwright');
exports.open=async()=>{
 const b=await chromium.launch();
 const c=await b.newContext({viewport:{width:390,height:752},deviceScaleFactor:3,locale:'ar-BH',hasTouch:true,isMobile:true});
 const p=await c.newPage();
 await p.route('**/*',r=>{const u=r.request().url();
  if(/facebook|fbq|google-analytics|googletagmanager|clarity|hotjar/.test(u))return r.abort();
  if(r.request().method()!=='GET'&&!u.startsWith('http://localhost'))return r.abort();
  return r.continue();});
 await p.goto('http://localhost:8081/shop/menu',{waitUntil:'networkidle',timeout:120000});
 await p.getByText('العربية',{exact:true}).click();
 await p.waitForTimeout(2500);
 return {b,p};
};
exports.box=async(p,loc)=>{const x=await loc.boundingBox();return x&&{x:Math.round(x.x+x.width/2),y:Math.round(x.y+x.height/2),w:Math.round(x.width),h:Math.round(x.height)};};
