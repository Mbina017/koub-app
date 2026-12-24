const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:390,height:752},deviceScaleFactor:3,isMobile:true,hasTouch:true});
const p=await c.newPage();await p.route('http://localhost:8099/**',r=>r.abort());
await p.goto('file://'+process.cwd()+'/o.html');await p.waitForTimeout(800);
const st=async(n,patch)=>{await p.evaluate(x=>{Object.assign(d,x);r();},patch);await p.waitForTimeout(700);await p.screenshot({path:`out/${n}.png`});};
await st('o1',{state:'waiting',started:false});
await st('o2',{state:'waiting',started:true});
await st('o3',{state:'ready',lines:[{name:'آيس سبانش لاتيه',qty:1,options:'حلا أقل',ready:true},{name:'تيراميسو',qty:1,options:'',ready:true}]});
await b.close();})();
