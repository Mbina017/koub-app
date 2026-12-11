// Screen styles, in iPhone points. Shop = koubbh.com shop app; .co = website checkout; .ty = order received.
export const CSS = `
/* shop (Expo app look) */
.shop{background:#F7F3EC;font-family:Plex}
.sh-head{height:54px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;background:#F7F3EC}
.sh-head img{height:34px}
.sh-head .l{display:flex;align-items:center;gap:14px;font-size:14px;font-weight:500}
.ic{width:24px;height:24px}
.bagw{position:relative}
.bbadge{position:absolute;top:-6px;right:-8px;min-width:18px;height:18px;border-radius:9px;background:#2F6B4F;color:#fff;font:700 11px Manrope;display:flex;align-items:center;justify-content:center}
.seg{margin:2px 12px 8px;height:44px;border-radius:14px;background:#EBE3D7;display:flex;padding:4px;gap:4px}
.seg div{flex:1;border-radius:11px;display:flex;align-items:center;justify-content:center;gap:6px;font-size:14px;font-weight:700;color:#4A4038}
.seg .on{background:#211914;color:#F7F3EC}
.strip{height:30px;background:#211914;color:#F3ECE2;font-size:12px;font-weight:500;display:flex;align-items:center;justify-content:center}
.tabs{position:absolute;left:0;right:0;bottom:0;height:78px;background:#FFFCF8;border-top:1px solid #E6DED2;display:flex;padding:8px 4px 24px;z-index:6}
.tabs div{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;color:#8a7f74;font-weight:500}
.tabs div.on{color:#211914;font-weight:700}
.tabs svg{width:22px;height:22px}
.sh-title{padding:18px 16px 4px;font-size:22px;font-weight:700}
.sh-sub{padding:0 16px 12px;font-size:13px;color:#6B6157}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 14px}
.card{position:relative}
.card .ph{height:200px;border-radius:16px;background:#EFE8DD;display:flex;align-items:flex-end;justify-content:center;overflow:hidden}
.card .ph img{height:190px}
.card h4{font-size:15px;font-weight:700;margin-top:8px}
.card span{font-size:13px;color:#6B6157}
.card .bs{position:absolute;top:10px;right:10px;background:#FFFCF8;border-radius:999px;padding:2px 9px;font-size:10.5px;font-weight:700}
.card.sel .ph{box-shadow:0 0 0 2.5px #2B241D}
/* product page */
.gal{position:relative;height:400px;background:#fff;overflow:hidden}
.gal img{position:absolute;top:0;left:50%;height:400px;margin-left:-150px;width:300px;object-fit:cover}
.dots{position:absolute;bottom:12px;left:0;right:0;display:flex;justify-content:center;gap:6px}
.dots i{width:6px;height:6px;border-radius:3px;background:#D9CFC2}
.dots i.on{width:18px;background:#2B241D}
.pd{padding:16px 16px 0}
.pd h2{font-size:26px;font-weight:700}
.pd .pr{font-size:17px;font-weight:700;margin-top:2px}
.pd p{font-size:13.5px;color:#6B6157;line-height:1.6;margin-top:8px}
.pills{display:flex;gap:6px;margin-top:12px;flex-wrap:wrap}
.pills span{border:1px solid #E6DED2;border-radius:999px;padding:4px 10px;font-size:11.5px;background:#FFFCF8}
.cta{position:absolute;left:14px;right:14px;bottom:26px;height:54px;border-radius:999px;background:#211914;color:#F7F3EC;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;z-index:5}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#FFFCF8;border-radius:24px 24px 0 0;padding:14px 16px 30px;box-shadow:0 -10px 30px rgba(43,36,29,.18);z-index:8}
.sheet .grab{width:40px;height:5px;border-radius:3px;background:#DCD2C4;margin:0 auto 14px}
.sheet .row{display:flex;align-items:center;gap:12px}
.sheet .row img{width:58px;height:58px;object-fit:contain;background:#EFE8DD;border-radius:12px}
.sheet .row b{font-size:16px}
.sheet .row small{display:block;font-size:13px;color:#6B6157}
.sheet .btns{display:flex;gap:10px;margin-top:16px}
.sheet .btns div{flex:1;height:48px;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:15px;font-weight:700}
.dim{position:absolute;inset:0;background:rgba(33,25,20,.35);z-index:7}
/* checkout (theme look) */
.co{background:#F7F4EF;font-family:Manrope,Noto,sans-serif;color:#2B2420}
.co-head{height:52px;display:flex;align-items:center;justify-content:space-between;padding:0 10px}
.co-head b{font-size:17px;font-weight:700}
.co-head img{height:26px}
.steps{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;padding:4px 16px 12px}
.steps div{font-size:12px;font-weight:700;color:#6E645B}
.steps div:before{content:"";display:block;height:4px;border-radius:999px;background:#E6DED2;margin-bottom:6px}
.steps div.c:before{background:#2B2420}
.steps div.c.cur{color:#2B2420;font-weight:800}
.box{background:#fff;border:1px solid #E6DED2;border-radius:18px;padding:12px;margin:0 14px 10px}
.item{display:flex;align-items:center;gap:12px}
.item .th{width:64px;height:64px;border-radius:12px;background:#EFE8DD;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;flex:none}
.item .th img{height:60px}
.item .nm{font-size:15px;font-weight:700}
.item .sm{font-size:12.5px;color:#6E645B}
.qty{margin-right:auto;display:flex;align-items:center;gap:12px;border:1px solid #E6DED2;border-radius:999px;padding:3px 10px;font:700 14px Manrope}
.sec{font-size:15px;font-weight:700;margin:6px 16px 8px;display:flex;align-items:center;gap:8px}
.sec i{width:22px;height:22px;border-radius:999px;background:#211914;color:#FAF7F2;display:flex;align-items:center;justify-content:center;font:800 12px Manrope;font-style:normal}
.up{margin:0 14px 10px;border-radius:18px;padding:12px;display:flex;align-items:center;gap:12px;border:1.5px dashed #C9B79F;background:#FBF6EE}
.up .th{width:50px;height:50px;border-radius:10px;background:#EFE8DD;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;flex:none}
.up .th img{height:48px}
.up b{font-size:14px;display:block}
.up small{font-size:12px;color:#7A6448}
.up .add{margin-right:auto;background:#211914;color:#fff;border-radius:999px;padding:7px 12px;font-size:12.5px;font-weight:700;white-space:nowrap}
.up.ok{border:1.5px solid #3F6B4A;background:#EAF1EC}
.meth{display:flex;gap:8px;margin:0 14px 10px}
.meth div{flex:1;background:#fff;border:1.5px solid #E6DED2;border-radius:14px;padding:10px 12px}
.meth div b{display:block;font-size:14px}
.meth div small{font-size:12px;color:#6E645B}
.meth div.on{border-color:#2B2420;box-shadow:inset 0 0 0 1px #2B2420}
.tot{display:flex;justify-content:space-between;margin:6px 18px 0;font-size:15px}
.tot b{font:800 17px Manrope,Noto}
.btn{position:absolute;left:14px;right:14px;bottom:28px;height:54px;border-radius:999px;background:#211914;color:#FAF7F2;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;z-index:5}
.fl{margin:0 14px 10px}
.fl label{display:block;font-size:12.5px;font-weight:700;margin-bottom:5px}
.fl .in{height:50px;border:1px solid #DCD2C4;border-radius:14px;background:#fff;display:flex;align-items:center;padding:0 14px;font-size:15px}
.fl .ph{color:#A79C90}
.dial{width:84px;height:50px;border:1px solid #DCD2C4;border-radius:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:6px;direction:ltr;font:600 14px Manrope;color:#6E645B;flex:none}
.dial img{width:20px;border-radius:3px}
.row2{display:flex;gap:8px}
.gift{margin:0 14px 10px;background:#fff;border:1px solid #E6DED2;border-radius:18px;padding:10px 14px;display:flex;align-items:center;gap:10px}
.gift b{font-size:14.5px;display:block}
.gift small{font-size:12px;color:#6E645B}
.sw{position:relative;width:46px;height:28px;border-radius:999px;background:#D9CFC2;flex:none;margin-right:auto}
.sw i{position:absolute;top:3px;right:3px;width:22px;height:22px;border-radius:999px;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.2)}
.opt{display:flex;align-items:center;gap:10px;background:#fff;border:1.5px solid #E6DED2;border-radius:14px;padding:12px;margin:0 14px 8px}
.opt .rd{width:20px;height:20px;border-radius:999px;border:1.5px solid #CFC4B6;flex:none;position:relative}
.opt .rd i{position:absolute;inset:4px;border-radius:999px;background:#2B2420}
.opt b{font-size:14.5px;display:block}
.opt small{font-size:12px;color:#6E645B}
.opt .bx{margin-right:auto;display:flex;gap:4px;direction:ltr}
.opt .bx span{border:1px solid #E6DED2;border-radius:6px;padding:2px 5px;font:800 10px Manrope;color:#2B2420;background:#FBF9F5}
.opt.on{border-color:#2B2420;box-shadow:inset 0 0 0 1px #2B2420}
.sum{margin:0 14px 12px;background:#fff;border:1px solid #E6DED2;border-radius:14px;padding:12px 14px;display:flex;justify-content:space-between;font-size:13.5px}
/* thank-you */
.ty{background:#F7F4EF;font-family:Manrope,Noto;text-align:center;padding:22px 18px 0}
.ty .ok{width:84px;height:84px;border-radius:50%;background:#3F6B4A;margin:8px auto 0;display:flex;align-items:center;justify-content:center}
.ty h2{font-size:24px;font-weight:700;margin-top:14px}
.ty .sub{font-size:14px;color:#6E645B;margin-top:4px}
.tl{text-align:right;background:#fff;border:1px solid #E6DED2;border-radius:18px;padding:16px 16px 6px;margin-top:20px}
.tl h5{font-size:14px;font-weight:700;margin-bottom:12px}
.tli{display:flex;gap:12px;align-items:flex-start;min-height:46px;position:relative}
.tli .d{width:18px;height:18px;border-radius:50%;border:2px solid #DCD2C4;background:#fff;flex:none;margin-top:2px;z-index:1}
.tli.on .d{background:#3F6B4A;border-color:#3F6B4A}
.tli b{font-size:14px;font-weight:700;color:#9A8F83}
.tli.on b{color:#2B2420}
.tli small{display:block;font-size:12px;color:#6E645B}
.tli:not(:last-child):after{content:"";position:absolute;right:8px;top:20px;bottom:-2px;width:2px;background:#E6DED2}
.wa{text-align:right;margin-top:12px;background:#EAF1EC;border-radius:14px;padding:12px 14px;font-size:13px;color:#2B2420;display:flex;gap:10px;align-items:center}
.notif{position:absolute;top:54px;left:8px;right:8px;background:rgba(250,250,250,.96);border-radius:22px;padding:12px 14px;display:flex;gap:10px;box-shadow:0 12px 30px rgba(0,0,0,.22);z-index:40;direction:ltr;text-align:left;font-family:Manrope}
.notif .ap{width:38px;height:38px;border-radius:9px;background:#25D366;flex:none;display:flex;align-items:center;justify-content:center}
.notif .t{font-size:13.5px;font-weight:800;display:flex;justify-content:space-between}
.notif .t span{font-weight:500;color:#8a8a8a;font-size:12px}
.notif .b{font-size:13px;line-height:1.38;color:#333;margin-top:1px}
.koub-h em{font-style:normal;color:#2F6B4F}
.caret{display:inline-block;width:1.6px;height:17px;background:#2F6B4F;vertical-align:middle}
.scr{position:absolute;inset:0}
`;
