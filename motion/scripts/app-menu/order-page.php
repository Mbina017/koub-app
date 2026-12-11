<?php
$_SERVER['REQUEST_URI']='/o/AAAAAAAAAAAA';
function add_action($h,$f,$p=10){$GLOBALS['F']=$f;}
function wp_parse_url($u,$c){return parse_url($u,$c);}
function status_header($c){} function nocache_headers(){} function header2(){}
function esc_url_raw($u){return $u;} function esc_url($u){return $u;}
function rest_url($p){return 'http://localhost:8099/'.$p;}
function get_template_directory_uri(){return '.';}
function wp_json_encode($v){return json_encode($v,JSON_UNESCAPED_UNICODE|JSON_UNESCAPED_SLASHES);}
function koub_bar_track($t){return ['no'=>27,'state'=>'waiting','started'=>false,'where'=>'','car'=>true,'arrived'=>['at'=>'x','spot'=>''],'fire_at'=>null,'eta'=>null,'card'=>null,'rate'=>false,'rated'=>false,'curbside_v2'=>true,
 'lines'=>[['name'=>'آيس سبانش لاتيه','qty'=>1,'options'=>'حلا أقل','ready'=>false],['name'=>'تيراميسو','qty'=>1,'options'=>'','ready'=>false]]];}
add_action('template_redirect',function(){
 $path=(string)wp_parse_url($_SERVER['REQUEST_URI']??'',PHP_URL_PATH);
 if(!preg_match('~^/o/([A-Za-z0-9]{12})/?$~',$path,$m))return;
 $d=koub_bar_track($m[1]);status_header($d?200:404);nocache_headers();@header('Content-Type: text/html; charset=utf-8');@header('X-Robots-Tag: noindex, nofollow');@header('Referrer-Policy: no-referrer');
 $api=esc_url_raw(rest_url('koub/v1/track/'.$m[1]));
 // The KOUB card for the browser that placed the order (loyalty-ahead.php, koub_loy_ahead_view): its own block.
 $kcjs=<<<'KOUBJS'
let CR=null,CB=false,kk="";const TK=api.split("/").pop();
function sec(){try{const m=JSON.parse(localStorage.getItem("koub-claims")||"{}");const v=m&&m[TK];return v&&typeof v.s==="string"?v.s:"";}catch(e){return "";}}
function dots(n,of){of=Math.max(1,Math.min(10,of|0));n=Math.min(n|0,of);let h="";for(let i=0;i<of;i++)h+=`<i class="${i<n?"f":""}"></i>`;return `<div class="dots">${h}</div>`;}
function aw(n){n=n|0;return n===1?"ختم واحد":n===2?"ختمين":n<=10?n+" أختام":n+" ختم";}function ew(n){n=n|0;return n+" stamp"+(n===1?"":"s");}
function kcr(){const el=document.getElementById("kc");if(!d.curbside_v2){el.innerHTML="";return;}const c=d.card,s=sec();let h="",k="";
 if(CR){k="r|"+JSON.stringify(CR);
  if(CR.card){h=`<div class="card kc2 ok"><b>🎁 ${CR.new?"صار عندك بطاقة KOUB":"بطاقة KOUB"}</b><small><bdi>${CR.new?"Your KOUB card is ready":"Your KOUB card"}</bdi></small><div class="earn">${CR.stamps|0} من ${CR.of|0}</div><small><bdi>${CR.stamps|0} of ${CR.of|0} stamps</bdi></small>${dots(CR.stamps,CR.of)}<small>${CR.rewards>0?"عندك قهوة مجانية 🤍<br><bdi>You have a free coffee</bdi>":`كل ${CR.of|0} أختام = قهوة مجانية علينا<br><bdi>Every ${CR.of|0} stamps = a coffee on us</bdi>`}</small>${CR.wallet?`<a class="go w" href="${esc(CR.wallet)}"> Add to Apple Wallet</a>`:""}<a class="go g" href="${esc(CR.url)}">عرض البطاقة · View my card</a><button class="lnk" onclick="top0()">تابع طلبي · Track my order</button></div>`;}
  else h=`<div class="card kc2 ok"><b>🎁 ${CR.earned>0?`انضاف لك ${aw(CR.earned)} على بطاقتك`:"طلبك على بطاقة KOUB حقتك"}</b><small><bdi>${CR.earned>0?`${ew(CR.earned)} added to your KOUB card`:"This order is on your KOUB card"}</bdi></small><small>الفاتورة ورابط بطاقتك يوصلونك على الواتساب<br><bdi>Your receipt and card link come to your WhatsApp</bdi></small><button class="lnk" onclick="top0()">تابع طلبي · Track my order</button></div>`;}
 else if(c&&c.added&&s){if(!CB)view();}
 else if(c&&c.added){k="a";h=`<div class="card kc2 ok"><b>🎁 طلبك على بطاقة KOUB</b><small><bdi>This order is on the KOUB card</bdi></small></div>`;}
 if(k===kk)return;kk=k;el.innerHTML=h;}
function top0(){window.scrollTo({top:0,behavior:"smooth"});}
async function view(){const s=sec();if(!s||CB)return;CB=true;
 try{const x=await fetch(api+"/card",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({secret:s})});const j=await x.json();
  if(x.ok&&j&&j.added){CR=j;kk="";kcr();return;}}catch(e){}
 setTimeout(()=>{CB=false;},15000);}
KOUBJS;
 echo '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>KOUB · طلبك</title>'
 .'<style>:root{--bg:#F5F0E8;--ink:#2B241D;--muted:#8A7F73;--card:#FFFFFF;--green:#2F6B4F;--amber:#9A5B13}*{box-sizing:border-box}'
 .'body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,"Segoe UI",Tahoma,sans-serif;min-height:100vh;display:flex;flex-direction:column;align-items:center}'
 .'header{text-align:center;padding:28px 16px 8px}.logo{display:block;margin:0 auto;width:170px;max-width:60vw;height:auto}'
 .'main{width:100%;max-width:460px;padding:16px;display:flex;flex-direction:column;gap:14px}.card{background:var(--card);border-radius:22px;padding:22px}'
 .'.no{text-align:center}.no small{color:var(--muted);font-size:14px}.no b{display:block;font-size:76px;line-height:1.1}'
 .'.state{text-align:center;font-size:24px;font-weight:700}.state.ready{color:var(--green)}.state.waiting{color:var(--amber)}.state.cancelled{color:#B3261E}'
 .'.steps{display:flex;gap:6px;margin-top:14px}.steps i{flex:1;height:6px;border-radius:3px;background:#EFE6DA}.steps i.on{background:var(--green)}'
 .'ul{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}li{display:flex;gap:10px;align-items:flex-start}li .q{min-width:30px;height:30px;border-radius:9px;background:#EFE6DA;display:flex;align-items:center;justify-content:center;font-weight:700}'
 .'li .n{flex:1}li .o{color:var(--amber);font-size:13px}li .r{color:var(--green);font-size:20px}.where{color:var(--muted);text-align:center;font-size:14px}.eta{text-align:center;margin-top:10px;font-size:15px;font-weight:600}footer{color:var(--muted);font-size:12px;padding:16px;text-align:center}'
 .'.ready-pop{animation:pop .6s ease}@keyframes pop{from{transform:scale(.9)}to{transform:scale(1)}}'
 .'#here:empty{display:none}.here{display:flex;flex-direction:column;gap:10px;text-align:center}.here b{font-size:19px}.here small{color:var(--muted);font-size:13px}.here.ok b{color:var(--green)}.here .spot{font-weight:600}'
 .'.kc{display:flex;flex-direction:column;gap:6px;text-align:center}.kc b{font-size:17px}.kc small{color:var(--muted);font-size:13px}.kc a{display:block;margin-top:6px;padding:12px;border-radius:14px;background:var(--ink);color:#fff;text-decoration:none;font-weight:600}'
 .'.kc2{display:flex;flex-direction:column;gap:10px;text-align:center}.kc2 b{font-size:19px}.kc2 small{color:var(--muted);font-size:13px}.kc2 .earn{font-weight:700;font-size:15px}.kc2 .dots{display:flex;justify-content:center;gap:8px;direction:ltr}.kc2 .dots i{width:22px;height:22px;border-radius:50%;border:2px solid var(--ink)}.kc2 .dots i.f{background:var(--ink)}.kc2 input{width:100%;min-height:48px;border:1px solid #E6DCCD;border-radius:12px;padding:0 12px;font-size:16px;text-align:center;background:#fff;color:var(--ink)}.kc2 .go{width:100%;min-height:54px;border:0;border-radius:16px;background:var(--ink);color:#fff;font-size:17px;font-weight:700;text-decoration:none;display:flex;align-items:center;justify-content:center}.kc2 .go:disabled{opacity:.5}.kc2 .g{background:#fff;color:var(--ink);border:1.5px solid var(--ink)}.kc2 .w{background:#000}.kc2 .lnk{color:var(--ink);font-weight:600;font-size:15px;text-decoration:underline;background:none;border:0;padding:6px;cursor:pointer}.kc2.ok b{color:var(--green)}.kc2 .err{color:#B3261E;font-size:14px}.kc2 .err:empty{display:none}#kc:empty{display:none}'
 .'#fx:empty{display:none}.fx{display:flex;flex-direction:column;gap:10px;text-align:center}.fx b{font-size:18px}.fx small{color:var(--muted);font-size:13px}.fx.ok b{color:var(--green)}'
 .'.fx .go{width:100%;min-height:54px;border:0;border-radius:16px;background:var(--ink);color:#fff;font-size:17px;font-weight:700;text-decoration:none;display:flex;align-items:center;justify-content:center}.fx .go:disabled{opacity:.5}.fx .g{background:#fff;color:var(--ink);border:1.5px solid var(--ink)}'
 .'.stars{display:flex;justify-content:center;gap:6px;direction:ltr}.stars button{width:48px;height:48px;border:0;background:none;font-size:36px;line-height:1;color:#E2D7C6;cursor:pointer}.stars button.on{color:#C9A46A}'
 .'.fx textarea{width:100%;min-height:84px;border:1px solid #E6DCCD;border-radius:12px;padding:10px 12px;font:inherit;font-size:15px;resize:vertical;background:#fff;color:var(--ink)}.fx .asp{display:flex;flex-direction:column;gap:4px;padding:6px 0;border-top:1px solid #EFE6DA}.fx .ar{display:flex;align-items:center;justify-content:space-between;gap:8px}.fx .ar span{font-size:14px;font-weight:600;text-align:start}.fx .ar .stars button{width:36px;height:36px;font-size:24px}.who{display:flex;gap:8px}.who button{flex:1;min-height:46px;border-radius:12px;border:1.5px solid #E6DCCD;background:#fff;color:var(--ink);font:inherit;font-size:14px;font-weight:600;cursor:pointer}.who button.on{border-color:var(--ink);background:var(--ink);color:#fff}.who small,.fx .ar small{font-size:11px;font-weight:500;opacity:.8;color:inherit}.fx .hint{color:var(--muted);font-size:12px}.fx .pb{display:flex;gap:8px;align-items:flex-start;text-align:start;font-size:13px;font-weight:600}.fx .pb input{width:20px;height:20px;flex:none;margin-top:2px}.fx .pb small{font-weight:500}.fx .err{color:#B3261E;font-size:14px}'
 .'.here input{width:100%;min-height:48px;border:1px solid #E6DCCD;border-radius:12px;padding:0 12px;font-size:16px;text-align:center;background:#fff;color:var(--ink)}'
 .'.here .go{width:100%;min-height:56px;border:0;border-radius:16px;background:var(--ink);color:#fff;font-size:18px;font-weight:700}.here .go:disabled{opacity:.5}.here summary{color:var(--muted);font-size:13px;cursor:pointer}.here details div{display:flex;flex-direction:column;gap:8px;margin-top:8px}.here .err{color:#B3261E;font-size:14px}</style></head><body>'
 .'<header><img class="logo" src="'.esc_url(get_template_directory_uri().'/assets/koub-logo-300.webp').'" width="170" height="65" alt="KOUB — Carry your story"></header><main id="m"></main><main id="kc"></main><main id="here"></main><main id="fx"></main><footer>تتحدث الصفحة بروحها · Updates by itself</footer>'
 .'<script>const api='.wp_json_encode($api).';let d='.wp_json_encode($d?:['state'=>'unknown']).';let last="";'
 
 .'const tm=x=>new Date(x).toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",timeZone:"Asia/Bahrain"});const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));'
 .'const T={payment_pending:["ننتظر تأكيد الدفع","Waiting for payment confirmation"],waiting:["نحضّر طلبك ☕","We are making it"],ready:["طلبك جاهز، تفضّل 🤍","Ready, please collect"],done:["استلمته، بالعافية 🤍","Collected, enjoy"],cancelled:["الطلب انلغى","Cancelled"],unknown:["ما لقينا الطلب","Order not found"]};'
 .'function r(){const s=d.state||"unknown";const t=d.arrived&&s==="ready"?["طلبك جاهز، جايينك للسيارة 🚗","Ready, coming out to your car"]:(T[s]||T.unknown);const st=s==="waiting"?(d.started?2:1):s==="ready"?3:s==="done"?4:0;'
 .'let h="";if(d.no)h+=`<div class="card no"><small>رقم طلبك · Your number</small><b>${d.no|0}</b></div>`;'
 .'h+=`<div class="card"><div class="state ${s} ${s==="ready"?"ready-pop":""}">${t[0]}</div><div class="where">${t[1]}</div>`+(d.fire_at&&s==="waiting"?`<div class="eta">🗓️ بنبدأ نحضّره ${tm(d.fire_at)} عشان يكون طازج لما توصل · Made fresh for ${tm(d.eta||d.fire_at)}</div>`:d.eta&&s==="waiting"?`<div class="eta">⏱️ جاهز تقريباً ${tm(d.eta)} · Ready about ${tm(d.eta)}</div>`:"")+(st?`<div class="steps">${[1,2,3,4].map(i=>`<i class="${i<=st?"on":""}"></i>`).join("")}</div>`:"")+`</div>`;'
 .'if(d.lines&&d.lines.length)h+=`<div class="card"><ul>${d.lines.map(l=>`<li><span class="q">${l.qty|0}</span><span class="n">${esc(l.name)}${l.options?`<div class="o">${esc(l.options)}</div>`:""}</span>${l.ready?`<span class="r">✓</span>`:""}</li>`).join("")}</ul></div>`;'
 .'if(d.where)h+=`<div class="where">${esc(d.where)}</div>`;h+=kc();document.getElementById("m").innerHTML=h;kcr();'
 .'if(s==="ready"&&last&&last!=="ready")readyNow();last=s;rh();fx();}'
 // Ready alert (API 1.39): vibration always; with "Alert me" pressed, a chime and a notification (while the page is open).
 .'let AL=false;try{AL=localStorage.getItem("koub-ready-alert")==="1"}catch(e){}let AC=null;'
 .'function ctx(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();return AC}catch(e){return null}}'
 .'function chime(){const c=ctx();if(!c)return;try{c.resume();const t=c.currentTime;[[880,0],[1175,.2],[1568,.4]].forEach(([f,o])=>{const v=c.createOscillator(),g=c.createGain();v.frequency.value=f;v.connect(g);g.connect(c.destination);g.gain.setValueAtTime(.0001,t+o);g.gain.exponentialRampToValueAtTime(.35,t+o+.02);g.gain.exponentialRampToValueAtTime(.0001,t+o+.6);v.start(t+o);v.stop(t+o+.65)})}catch(e){}}'
 .'function readyNow(){if(navigator.vibrate)navigator.vibrate([300,120,300,120,300]);if(AL){chime();if("Notification"in window&&Notification.permission==="granted"){try{new Notification("KOUB",{body:(d.no?"#"+(d.no|0)+" · ":"")+"طلبك جاهز، تفضّل 🤍 · Your order is ready",tag:"koub-ready"})}catch(e){}}}'
 .'const t0=document.title;let i=0;const iv=setInterval(()=>{document.title=(i++%2)?t0:"✅ طلبك جاهز";if(i>20){clearInterval(iv);document.title=t0}},1000);}'
 .'async function alertOn(){AL=true;try{localStorage.setItem("koub-ready-alert","1")}catch(e){}const c=ctx();if(c)try{await c.resume()}catch(e){}if("Notification"in window&&Notification.permission==="default"){try{await Notification.requestPermission()}catch(e){}}fk="";fx();}'
 // The fx() below also keeps this order's code in this browser from the moment it is confirmed (a newer order is never
 // replaced by an older one), for the web shop's "Rate your last order" (koub-app-private lib/last-order); the store
 // decides when it can be rated.
 // Rating once collected (customer-feedback.php): stars, optional stars for taste/speed/service, a note, and with or
 // without my name. Google is offered to everyone after (when the owner set the link).
 // Only a confirmed order is kept as the last order for "Rate your last order" (never payment_pending, cancelled or a failed read).
 .'const OK=["waiting","ready","done"];let ST=0,P={},AN=false,PB=false,RV=null,SN=false,fk="";const PA=[["taste","الطعم","Taste"],["speed","السرعة","Speed"],["service","التعامل","Service"]];'
 .'const sb=(cur,fn)=>`<div class="stars">${[1,2,3,4,5].map(n=>`<button type="button" aria-label="${n}" class="${n<=cur?"on":""}" onclick="${fn}${n})">★</button>`).join("")}</div>`;'
 .'function setP(k,n){if(SN)return;P[k]=n;fk="";fx()}function setA(v){if(SN)return;AN=v;fk="";fx()}function setPB(v){if(SN)return;PB=v;fk="";fx()}'
 .'function fx(){const el=document.getElementById("fx");const s=d.state;let h="";'
 .'if(s==="waiting"||(s==="ready"&&!AL)){h=AL?`<div class="card fx ok"><b>🔔 بننبهك بصوت لمّا يجهز</b><small>We will alert you when it is ready. Keep this page open.</small></div>`:`<div class="card fx"><b>تبي ننبهك لمّا يجهز؟</b><small>A sound and a notification when your order is ready</small><button class="go" onclick="alertOn()">🔔 نبهني · Alert me</button></div>`}'
 .'else if(RV!==null){h=`<div class="card fx ok"><b>شكراً على رأيك 🤍</b><small>Thank you for your feedback</small>${RV?`<small>تقدر تكتب تقييمك في Google بعد<br>You can also review us on Google</small><a class="go g" href="${esc(RV)}" target="_blank" rel="noopener">⭐ قيّمنا في Google · Rate us on Google</a>`:""}</div>`}'
 .'else if(d.rate){h=`<div class="card fx"><b>شلون كان طلبك؟</b><small>How was your order?</small>${sb(ST,"setS(")}`'
 .'+(ST?`<div class="asp"><small>قيّم بالتفصيل (اختياري) · <bdi>Rate the details (optional)</bdi></small>${PA.map(([k,a,e])=>`<div class="ar"><span>${a}<br><small>${e}</small></span>${sb(P[k]||0,"setP(\x27"+k+"\x27,")}</div>`).join("")}</div>`'
 .'+`<textarea id="fn" maxlength="300" placeholder="ملاحظة (اختياري) · A note (optional)"></textarea>`'
 .'+`<label class="pb"><input type="checkbox" ${PB?"checked":""} onchange="setPB(this.checked)"> <span>اسمح لكوب تعرض ملاحظتي في التقييمات بدون اسمي (اختياري)<br><small>You may show my note in KOUB reviews, without my name (optional)</small></span></label>`'
 .'+`<div class="who" role="radiogroup"><button type="button" role="radio" aria-checked="${!AN}" class="${AN?"":"on"}" onclick="setA(false)">باسمي<br><small>With my name</small></button><button type="button" role="radio" aria-checked="${AN}" class="${AN?"on":""}" onclick="setA(true)">🔒 بدون اسم<br><small>Anonymous</small></button></div>`'
 .'+`<small class="hint">${AN?"ما بنعرف منو أنت ولا رقم طلبك<br>We will not see your name or order number":"يوصلنا اسمك عشان نقدر نرد عليك<br>We see your name so we can follow up"}</small>`'
 .'+`<button class="go" onclick="rate()" ${SN?"disabled":""}>أرسل · Send</button><div class="err" id="ferr"></div>`:"")+`</div>`}'
 .'try{const at=typeof d.at==="string"?Date.parse(d.at):NaN;if(OK.includes(s)&&at>0){const o=JSON.parse(localStorage.getItem("koub-last-order")||"null");if(!o||!(o.at>at))localStorage.setItem("koub-last-order",JSON.stringify({t:api.split("/").pop(),at}))}}catch(e){}
 const k=s+"|"+AL+"|"+ST+"|"+JSON.stringify(P)+"|"+AN+"|"+PB+"|"+SN+"|"+(RV!==null)+"|"+d.rate;if(k===fk)return;const keep=(document.getElementById("fn")||{}).value||"";fk=k;el.innerHTML=h;const n=document.getElementById("fn");if(n)n.value=keep;}'
 .'function setS(n){if(SN)return;ST=n;fk="";fx()}'
 .'function ferr(m){const e=document.getElementById("ferr");if(e)e.textContent=m;}async function rate(){if(SN)return;SN=true;const b=document.querySelector("#fx button.go");if(b)b.disabled=true;const note=(document.getElementById("fn")||{}).value||"",anon=AN;'
 .'try{const x=await fetch(api+"/rate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({stars:ST,note,anon,parts:P,public:PB&&note.trim()!==""})});const j=await x.json();if(x.ok){SN=false;RV=j.review_url||"";d.rate=false;fx();return;}SN=false;fk="";fx();ferr(j.message||"ما قدرنا نرسل. جرّب مرة ثانية.");}catch(e){SN=false;fk="";fx();ferr("ما قدرنا نوصل. جرّب مرة ثانية.");}}'
 .$kcjs.'function kc(){const c=d.card;if(d.curbside_v2||!c||!c.added)return "";if(!c.url)return c.of?`<div class="card kc"><b>🎁 بطاقة KOUB · ${c.stamps|0} من ${c.of|0}</b><small>${c.rewards>0?"عندك كوب مجاني 🤍 · You have a free drink":"انضافت أختامك · Stamps added"}</small></div>`:`<div class="card kc"><b>🎁 انضافت أختامك لبطاقة KOUB</b><small>Stamps added to your KOUB card</small></div>`;'
 .'try{const l=JSON.parse(localStorage.getItem("koub-ahead-last")||"null");if(l&&typeof l==="object"&&l.card!==c.token){l.card=c.token;localStorage.setItem("koub-ahead-last",JSON.stringify(l));}}catch(e){}'
 .'return `<div class="card kc"><b>🎁 ${c.new?"صار عندك بطاقة KOUB":"بطاقة KOUB"} · ${c.stamps|0} من ${c.of|0}</b><small>${c.rewards>0?"عندك كوب مجاني 🤍 · You have a free drink":`كل ${c.of|0} أكواب، الكوب اللي بعدها علينا · Every ${c.of|0} cups, the next one is on us`}</small><a href="${esc(c.url)}">افتح بطاقتك وأضفها لجوالك</a></div>`;}'
 .'let hk="";function rh(){const s=d.state;const on=d.car&&!!d.arrived&&(s==="waiting"||s==="ready");const a=d.arrived;const k=on?(a?"a|"+a.spot:"n"):"";if(k===hk)return;hk=k;const el=document.getElementById("here");if(!on){el.innerHTML="";return;}'
 .'el.innerHTML=a?`<div class="card here ok"><b>وصلنا خبر 👍 بنجيب طلبك لسيارتك 🚗</b><small>We know you’re here and will bring it out</small>${a.spot?`<div class="spot">📍 ${esc(a.spot)}</div>`:""}${d.curbside_v2?"":`<details><summary>تغيير المكان · Change place</summary><div><input id="spot" maxlength="40" placeholder="رقم الموقف أو مكانك"><button class="go" onclick="here()">تحديث · Update</button></div></details>`}<div class="err" id="herr"></div></div>`'
 .':`<div class="card here"><b>وصلت عند الكشك؟ 🚗</b><small>Parked outside? Tell us and we bring it to your car</small><input id="spot" maxlength="40" placeholder="رقم الموقف أو مكانك (اختياري)"><button class="go" onclick="here()">وصلت 🚗 · I’m here</button><div class="err" id="herr"></div></div>`;}'
 .'async function here(){const b=document.querySelectorAll(".go");b.forEach(x=>x.disabled=true);const sp=(document.getElementById("spot")||{}).value||"";const fail=m=>{document.getElementById("herr").textContent=m||"ما قدرنا نوصل. جرّب مرة ثانية.";b.forEach(x=>x.disabled=false);};'
 .'try{const x=await fetch(api+"/here",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({spot:sp})});const j=await x.json();if(x.ok){d=j;hk="";r();return;}fail(j.message);}catch(e){fail();}}'
 .'async function p(){try{const x=await fetch(api,{cache:"no-store"});d=await x.json();r();if(["done","cancelled","unknown"].includes(d.state))return;}catch(e){}setTimeout(p,5000);}'
 .'r();if(!["done","cancelled","unknown"].includes(d.state))setTimeout(p,5000);</script></body></html>';
 return;
},-1);
($GLOBALS["F"])();
