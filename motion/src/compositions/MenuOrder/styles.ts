// Screen styles in iPhone points, after themes/koub-exact-woo/assets/koub-menu-v2.css (light only).
// --bg #F7F3EC  --paper #fff  --ink #231C17  --ink-2 #4A3F37  --muted #7C7067  --line #ECE4D8  --soft #F1EBE1
// --espresso #2B2118  --gold #C9A46A  --gold-soft #F6EBD3  radii 24/18/12, shadow 0 8px 24px rgba(35,28,23,.06)
export const MENU_CSS = `
.koub-h em{font-style:normal;color:#805139}
.mn{position:absolute;inset:0;background:#F7F3EC;color:#231C17;font-family:Manrope,Noto;direction:rtl}
.mn-top{height:56px;display:flex;align-items:center;justify-content:space-between;padding:0 16px}
.mn-top img{height:28px}
.mn-lang{height:34px;padding:0 14px;border-radius:999px;border:1px solid #ECE4D8;background:#fff;font:700 13px Manrope;display:flex;align-items:center}
/* current menu (body.m-v3): light hero, no card */
.mn-hero{position:absolute;top:56px;left:16px;right:16px;padding-top:14px}
.mn-eye{font-size:12px;font-weight:700;color:#73533e}
.mn-hero h1{font-size:42px;font-weight:700;line-height:1.15;margin-top:2px}
.mn-pill{display:inline-flex;align-items:center;height:32px;padding:0 13px;border-radius:999px;background:#ece3d6;font-size:12.5px;font-weight:700;margin-top:8px}
.mn-tabs{position:absolute;top:192px;left:0;right:0;height:78px;display:flex;gap:12px;padding:6px 16px}
.mn-tab{flex:none;width:56px;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:12px;font-weight:700;color:#4A3F37;text-align:center;line-height:1.2}
.mn-tab span{width:46px;height:46px;border-radius:50%;overflow:hidden;background:#fff;box-shadow:0 0 0 1px #ECE4D8;display:grid;place-items:center}
.mn-tab img{width:100%;height:100%;object-fit:cover}
.mn-tab.mug span{background:radial-gradient(circle at 35% 30%,#e3d3c1,#c4a98f 75%)}
.mn-tab.mug img{width:auto;height:34px;object-fit:contain;filter:drop-shadow(0 2px 2px rgba(60,40,25,.25))}
.mn-tab.on{color:#231C17;font-weight:800}
.mn-tab.on span{box-shadow:0 0 0 2px #F7F3EC,0 0 0 4px #231C17}
.mn-h2{position:absolute;top:282px;right:16px;font-size:26px;font-weight:700}
.mn-list{position:absolute;top:326px;left:16px;right:16px;border-radius:24px;background:#fff;box-shadow:0 8px 24px rgba(35,28,23,.06);overflow:hidden}
.mn-row{height:84px;display:flex;align-items:center;gap:10px;padding:0 14px;position:relative}
.mn-row+.mn-row:before{content:"";position:absolute;top:0;right:88px;left:14px;height:1px;background:#ECE4D8}
.mn-row img{width:64px;height:64px;border-radius:16px;object-fit:cover;flex:none}
.mn-row .tx{flex:1;min-width:0;display:grid;gap:1px}
.mn-name{font-size:15px;font-weight:700;line-height:1.3}
.mn-note{font-size:12px;color:#7C7067}
.mn-price{font-size:13px;font-weight:700;color:#4A3F37}
.mn-add{width:38px;height:38px;border-radius:50%;background:#231C17;color:#fff;display:grid;place-items:center;box-shadow:0 4px 12px rgba(35,28,23,.18);flex:none}
.mn-back{position:absolute;inset:0;background:rgba(30,23,18,.5)}
.mn-panel{position:absolute;left:0;right:0;bottom:0;background:#F7F3EC;border-radius:26px;overflow:hidden;padding:0 18px}
.mn-grab{height:36px;display:flex;align-items:center;justify-content:center;position:relative}
.mn-grab:before{content:"";width:38px;height:5px;border-radius:3px;background:#DDD3C5}
.mn-x{position:absolute;left:0;top:6px;width:28px;height:28px;border-radius:50%;background:#ECE4D8;display:grid;place-items:center;font:700 14px Manrope;color:#4A3F37}
.mn-ihero{margin:0 -18px;height:330px;position:relative;overflow:hidden}
.mn-ihero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 62%}
.mn-ihead{height:72px;padding-top:12px}
.mn-ihead h3{font-size:24px;font-weight:700;line-height:1.25}
.mn-ihead .mn-price{font-size:16px}
.mn-gt{height:26px;display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700;margin-top:8px}
.mn-req{font-size:10.5px;font-weight:700;color:#7C7067;background:#ECE4D8;border-radius:999px;padding:1px 8px}
.mn-opts{display:grid;gap:8px;height:48px}
.mn-opts.c2{grid-template-columns:1fr 1fr}.mn-opts.c3{grid-template-columns:1fr 1fr 1fr}
.mn-opt{display:flex;align-items:center;justify-content:space-between;padding:0 12px;border-radius:12px;border:1.5px solid #ECE4D8;background:#fff;font-size:12.5px;font-weight:700;white-space:nowrap}
.mn-opt:after{content:"";flex:none;width:16px;height:16px;border-radius:50%;border:2px solid #A89C90;box-sizing:border-box}
.mn-opt.on{border-color:#231C17}.mn-opt.on:after{border:5px solid #231C17}
.mn-foot{position:absolute;left:0;right:0;bottom:0;height:82px;border-top:1px solid #ECE4D8;background:#F7F3EC;display:flex;align-items:center;gap:10px;padding:0 18px}
.mn-cta{flex:1;height:52px;border-radius:999px;background:#231C17;color:#fff;font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px}
.mn-step{width:108px;height:44px;border-radius:999px;background:#F1EBE1;border:1px solid #ECE4D8;display:flex;align-items:center;justify-content:space-around;font:800 15px Manrope}
.mn-bar{position:absolute;left:14px;right:14px;bottom:12px;height:56px;border-radius:999px;background:#231C17;color:#fff;display:flex;align-items:center;gap:10px;padding:0 18px 0 8px;font-size:14.5px;font-weight:700;box-shadow:0 10px 26px rgba(35,28,23,.3)}
.mn-count{min-width:28px;height:28px;border-radius:999px;background:#C9A46A;color:#231C17;display:grid;place-items:center;font:800 13px Manrope}
.mn-bar .lb{flex:1}
.mn-total{padding:8px 13px;border-radius:999px;background:rgba(255,255,255,.12)}
.mn-sh{height:50px;display:flex;align-items:center;justify-content:space-between}
.mn-sh h2{font-size:19px;font-weight:700}
.mn-link{font-size:13px;font-weight:700;color:#694831}
.mn-rm{font-size:11.5px;color:#694831;text-decoration:underline;margin-top:4px;text-align:center}
.mn-kiosk{height:40px;border-radius:13px;background:#eee5d8;display:flex;align-items:center;padding:0 12px;font-size:12px;font-weight:700;color:#4A3F37}
.mn-line{height:72px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #ECE4D8}
.mn-line img{width:54px;height:54px;border-radius:14px;object-fit:cover}
.mn-line .tx{flex:1}
.mn-mini{width:84px;height:34px;border-radius:999px;background:#F1EBE1;border:1px solid #ECE4D8;display:flex;align-items:center;justify-content:space-around;font:800 13px Manrope}
.mn-sug{height:76px;border-radius:18px;border:1.5px dashed #C9A46A;background:#FBF6EC;display:flex;align-items:center;gap:12px;padding:0 12px}
.mn-sug img{width:52px;height:52px;border-radius:12px;object-fit:cover}
.mn-sug small{display:block;font-size:10.5px;font-weight:700;color:#A47A48}
.mn-sug b{display:block;font-size:14px}
.mn-sug .tx{flex:1;font-size:12px;color:#4A3F37}
.mn-sug .add{width:70px;height:36px;border-radius:999px;background:#231C17;color:#fff;display:grid;place-items:center;font-size:13px;font-weight:700}
.mn-sum{display:flex;justify-content:space-between;align-items:center;font-size:16px;font-weight:700}
.mn-sec{font-size:14.5px;font-weight:700;margin:6px 0 8px}
.mn-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;height:70px}
.mn-tile{border-radius:16px;border:1.5px solid #ECE4D8;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:13px;font-weight:700}
.mn-tile i{font-style:normal;font-size:20px}
.mn-tile.on{border-color:#231C17;box-shadow:inset 0 0 0 1px #231C17}
.mn-lbl{font-size:12px;font-weight:700;color:#4A3F37;height:20px}
.mn-in{height:44px;border-radius:12px;border:1.5px solid #ECE4D8;background:#fff;display:flex;align-items:center;padding:0 12px;font-size:14px;font-weight:600}
.mn-in.f{border-color:#231C17}
.mn-hint{font-size:11.5px;color:#7C7067;margin-top:5px}
.mn-cc{width:92px;flex:none;justify-content:center;direction:ltr;font:700 13px Manrope;gap:5px}
.mn-pay{position:absolute;inset:0;background:#F7F4EF;padding:0 16px;font-family:Manrope,Noto}
.mn-ph{height:56px;display:flex;align-items:center;justify-content:space-between}
.mn-ph h1{font-size:20px;font-weight:700}
.mn-intro{border-radius:16px;background:#2B241D;color:#F7F3EC;padding:12px 16px;margin-top:6px}
.mn-intro b{display:block;font-size:12.5px;line-height:1.4;color:#EBDDBD}
.mn-intro strong{display:block;font:800 22px/1.25 Manrope,Noto;margin:2px 0}
.mn-intro span{display:block;font-size:12px;line-height:1.4;color:#EFE8DD}
.mn-tbl{margin-top:10px;border-radius:14px;background:#fff;border:1px solid #ECE4D8;font-size:12.5px}
.mn-tbl div{display:flex;justify-content:space-between;padding:7px 13px}
.mn-tbl div+div{border-top:1px solid #ECE4D8}
.mn-meth{height:64px;border-radius:14px;border:1.5px solid #ECE4D8;background:#fff;display:flex;align-items:center;gap:10px;padding:0 12px;margin-bottom:8px}
.mn-meth .r{width:18px;height:18px;border-radius:50%;border:2px solid #A89C90;flex:none;box-sizing:border-box}
.mn-meth.on{border-color:#231C17}.mn-meth.on .r{border:5px solid #231C17}
.mn-meth .tx{flex:1}
.mn-meth strong{display:block;font-size:13.5px}
.mn-meth small{display:block;font-size:11.5px;color:#7C7067}
.mn-badge{height:30px;padding:0 8px;border-radius:8px;border:1px solid #ECE4D8;display:flex;align-items:center;font:800 10px Manrope;color:#1A1F71;direction:ltr}
.mn-st{position:absolute;inset:0;background:#F7F3EC;padding:16px;display:flex;flex-direction:column;align-items:center;font-family:Manrope,Noto}
.mn-st img{height:26px}
.mn-card{width:100%;background:#fff;border-radius:18px;box-shadow:0 8px 24px rgba(35,28,23,.06);margin-top:12px;padding:14px 16px;text-align:center}
.mn-card small{display:block;font-size:12px;color:#7C7067;font-weight:700}
.mn-no{font:800 60px Manrope;line-height:1.1}
.mn-state{font-size:19px;font-weight:700}
.mn-where{font-size:12px;color:#7C7067;margin-top:2px}
.mn-bars{display:flex;gap:6px;margin-top:12px;direction:rtl}
.mn-bars i{flex:1;height:6px;border-radius:3px;background:#ECE4D8}
.mn-bars i.on{background:#2B2118}
.mn-it{display:flex;justify-content:space-between;font-size:13px;font-weight:700;padding:6px 0;text-align:right}
.mn-it span{color:#3F6B4A}
.mn-up{margin-top:auto;font-size:11px;color:#A89C90}
`;
