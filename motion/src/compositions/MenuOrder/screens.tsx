import {Img, staticFile} from 'remotion';
import {back, blink, clamp, easeInOut, easeOut, lerp, press, seg, show, typed} from '../../lib/anim';
import {CUSTOMER, DRINK, fils, MENU_ROWS, SWEET, TABS} from './copy';
import {MENU_ORDER as T} from './timeline';

const photo = (id: string) => staticFile(id === 'mug' ? 'img/mugs/manama.webp' : `img/menu/${id}.webp`);
const Plus = () => <svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 2v12M2 8h12" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" /></svg>;
const Caret = ({on, t}: {on: boolean; t: number}) => <span style={{display: 'inline-block', width: 1.5, height: 16, background: '#231C17', marginInline: 1, opacity: on ? blink(t) : 0}} />;
/** A button that dips when the finger presses it. */
const pr = (t: number, at: number) => ({transform: `scale(${1 - press(t, at) * 0.05})`});

/** koubbh.com/menu in Arabic: header, dark hero, photo tabs, the coffee list. Scrolls to Spanish Latte. */
export const MenuPage = ({t}: {t: number}) => {
  const M = T.menu;
  const y = -easeInOut(seg(t, ...M.scroll)) * M.scrollBy;
  return (
    <div className="mn">
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${y}px)`}}>
        <div className="mn-top"><Img src={staticFile('brand/logo.png')} /><div className="mn-lang">English</div></div>
        <div className="mn-hero">
          <div className="mn-eye">الريم سنتر، الرفاع</div>
          <h1>المنيو</h1>
          <div className="mn-pill">استلام من كوب · الطلب أونلاين متاح</div>
        </div>
        <div className="mn-tabs">
          {TABS.map(([img, label], i) => <div key={label} className={`mn-tab${i === 0 ? ' on' : ''}${img === 'mug' ? ' mug' : ''}`}><span><Img src={photo(img)} /></span>{label}</div>)}
        </div>
        <div className="mn-h2">القهوة</div>
        <div className="mn-list">
          {MENU_ROWS.map((r, i) => (
            <div key={r.img} className="mn-row" style={{background: i === 6 ? `rgba(241,235,225,${press(t, M.plus, 0.25)})` : undefined}}>
              <Img src={photo(r.img)} />
              <div className="tx"><div className="mn-name">{r.name}</div>{r.note ? <div className="mn-note">{r.note}</div> : null}
                <div className="mn-price">{r.from ? 'من ' : ''}{fils(r.price)}</div></div>
              <div className="mn-add" style={i === 6 ? pr(t, M.plus) : undefined}><Plus /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Opt = ({on, children}: {on: boolean; children: string}) => <div className={`mn-opt${on ? ' on' : ''}`}>{children}</div>;

/** Item sheet for Spanish Latte: hot/iced (photo changes), milk, sweetness, quantity, add. */
export const ItemSheet = ({t}: {t: number}) => {
  const I = T.item;
  const op = easeOut(seg(t, I.open, I.open + 0.4)), cl = easeInOut(seg(t, I.close, I.close + 0.35));
  if (op <= 0 || cl >= 1) return null;
  const iced = t >= I.iced, less = t >= I.less, ph = seg(t, I.iced, I.iced + 0.35);
  const sy = -easeInOut(seg(t, ...I.scroll)) * 260; // the sheet scrolls up to the choices
  return (
    <>
      <div className="mn-back" style={{opacity: op * (1 - cl)}} />
      <div className="mn-panel" style={{top: 90, transform: `translateY(${(1 - op) * 700 + cl * 700}px)`}}>
        <div style={{position: 'absolute', inset: '0 18px', transform: `translateY(${sy}px)`}}>
        <div style={{height: 44}} />
        <div className="mn-ihero">
          <Img src={photo('spanish-latte-hot')} />
          <Img src={photo('spanish-latte-iced')} style={{opacity: ph, transform: `scale(${lerp(1.06, 1, ph)})`}} />
        </div>
        <div className="mn-ihead"><h3>{DRINK.name}</h3><div className="mn-price">{iced ? '' : 'من '}{fils(DRINK.price)}</div></div>
        <div style={{position: 'absolute', top: 454, left: 0, right: 0}}>
          <div className="mn-gt">حار أو بارد<span className="mn-req">مطلوب</span></div>
          <div className="mn-opts c2"><Opt on={!iced}>حار · 8 أونص</Opt><div style={pr(t, I.iced)} className="mn-opts" ><Opt on={iced}>بارد · 12 أونص</Opt></div></div>
        </div>
        <div style={{position: 'absolute', top: 540, left: 0, right: 0}}>
          <div className="mn-gt">الحليب</div>
          <div className="mn-opts c2"><Opt on>حليب عادي</Opt><Opt on={false}>حليب خالي الدسم</Opt></div>
        </div>
        <div style={{position: 'absolute', top: 626, left: 0, right: 0}}>
          <div className="mn-gt">الحلا</div>
          <div className="mn-opts c3"><div style={pr(t, I.less)} className="mn-opts"><Opt on={less}>حلا أقل</Opt></div><Opt on={!less}>عادي</Opt><Opt on={false}>حلا زيادة</Opt></div>
        </div>
        </div>
        <div className="mn-grab" style={{position: 'absolute', top: 0, left: 18, right: 18, background: sy < -40 ? '#F7F3EC' : 'transparent'}}><div className="mn-x" style={{background: 'rgba(236,228,216,.92)'}}>✕</div></div>
        <div className="mn-foot">
          <div className="mn-step"><span>−</span>1<span>+</span></div>
          <div className="mn-cta" style={pr(t, I.add)}>أضف · {fils(DRINK.price)}</div>
        </div>
      </div>
    </>
  );
};

/** The black "View basket" bar that rises once something is in the basket. */
export const OrderBar = ({t}: {t: number}) => {
  const B = T.bar, i = easeOut(seg(t, B.in, B.in + 0.35));
  if (i <= 0 || t > T.basket.open + 0.4) return null;
  return (
    <div className="mn-bar" style={{transform: `translateY(${(1 - i) * 90}px) scale(${1 - press(t, B.tap) * 0.04})`}}>
      <span className="mn-count" style={{transform: `scale(${back(seg(t, B.count, B.count + 0.35))})`}}>1</span>
      <span className="lb">عرض السلة</span><span className="mn-total">{fils(DRINK.price)}</span>
    </div>
  );
};

const Line = ({img, name, sub, price}: {img: string; name: string; sub?: string; price: number}) => (
  <div className="mn-line"><Img src={photo(img)} /><div className="tx"><div className="mn-name">{name}</div>{sub ? <div className="mn-note">{sub}</div> : null}
    <div className="mn-price">{fils(price)}</div></div><div><div className="mn-mini"><span>−</span>1<span>+</span></div><div className="mn-rm">حذف</div></div></div>
);

/** Basket sheet, then the checkout inside the same sheet (pickup: kiosk or car, details, pay). */
export const BasketSheet = ({t}: {t: number}) => {
  const K = T.basket, C = T.checkout;
  const op = easeOut(seg(t, K.open, K.open + 0.4));
  if (op <= 0 || t > T.payment.at + 0.6) return null;
  const leave = easeInOut(seg(t, T.payment.at, T.payment.at + 0.5));
  const added = seg(t, K.upsell + 0.1, K.upsell + 0.4), total = DRINK.price + (t > K.upsell + 0.2 ? SWEET.price : 0);
  const co = easeInOut(seg(t, C.at, C.at + 0.4)); // basket → checkout
  const top = lerp(300, 20, co);
  const car = easeInOut(seg(t, C.car + 0.05, C.car + 0.4)), D = car * 104;
  const field = (a: number, b: number, text: string, focus: number) => {
    const on = t >= focus && t < b + 0.5;
    return <div className={`mn-in${on ? ' f' : ''}`}>{typed(t, a, b, text)}<Caret on={on} t={t} /></div>;
  };
  return (
    <>
      <div className="mn-back" style={{opacity: op}} />
      <div className="mn-panel" style={{top, transform: `translateY(${(1 - op) * 480}px)`, opacity: 1 - leave}}>
        {/* basket */}
        <div style={{position: 'absolute', inset: '0 18px', opacity: 1 - co, visibility: co >= 1 ? 'hidden' : 'visible'}}>
          <div className="mn-sh"><h2>سلتك</h2><div className="mn-x" style={{position: 'static'}}>✕</div></div>
          <div className="mn-kiosk" style={{position: 'absolute', top: 52, left: 0, right: 0}}>استلام · كوب، الريم سنتر، الرفاع</div>
          <div style={{position: 'absolute', top: 104, left: 0, right: 0}}><Line img="spanish-latte-iced" name={DRINK.name} sub={DRINK.choice} price={DRINK.price} /></div>
          <div style={{position: 'absolute', top: 188, left: 0, right: 0, ...show(1 - added, 0, 0, lerp(1, 0.96, added))}}>
            <div className="mn-sug"><Img src={photo('tiramisu')} /><div className="tx"><small>أطيب مع قهوتك</small><b>{SWEET.name}</b>{fils(SWEET.price)}</div>
              <div className="add" style={pr(t, K.upsell)}>أضف</div></div>
          </div>
          <div style={{position: 'absolute', top: 188, left: 0, right: 0, ...show(added, 0, (1 - added) * 14)}}><Line img="tiramisu" name={SWEET.name} price={SWEET.price} /></div>
          <div className="mn-sum" style={{position: 'absolute', top: 276, left: 0, right: 0}}><span>المجموع</span>
            <span style={{display: 'inline-block', transform: `scale(${1 + press(t, K.upsell + 0.25, 0.2) * 0.12})`}}>{fils(total)}</span></div>
          <div className="mn-cta" style={{position: 'absolute', top: 318, left: 0, right: 0, ...pr(t, K.next)}}>المتابعة للدفع</div>
          <div className="mn-link" style={{position: 'absolute', top: 382, left: 0, right: 0, textAlign: 'center'}}>إضافة صنف ثاني</div>
        </div>
        {/* checkout */}
        <div style={{position: 'absolute', inset: '0 18px', opacity: co, visibility: co <= 0 ? 'hidden' : 'visible'}}>
          <div className="mn-sh"><h2>الدفع</h2><span className="mn-link">رجوع للسلة</span></div>
          <div className="mn-sec" style={{position: 'absolute', top: 54}}>وين تستلم طلبك؟</div>
          <div className="mn-tiles" style={{position: 'absolute', top: 84, left: 0, right: 0}}>
            <div className={`mn-tile${t < C.car ? ' on' : ''}`}><i>🏪</i>من الكشك</div>
            <div className={`mn-tile${t >= C.car ? ' on' : ''}`} style={pr(t, C.car)}><i>🚗</i>إلى سيارتي</div>
          </div>
          <div style={{position: 'absolute', top: 164, left: 0, right: 0, ...show(car, 0, (1 - car) * -10)}}>
            <div className="mn-lbl">رقم لوحة السيارة</div>
            {field(...C.plate, CUSTOMER.plate, C.plateTap)}
            <div className="mn-hint">خلك في سيارتك، ونطلّع لك طلبك.</div>
          </div>
          <div style={{position: 'absolute', top: 164 + D, left: 0, right: 0}}>
            <div className="mn-sec">بياناتك</div>
            <div className="mn-lbl" style={{marginTop: 2}}>الاسم</div>
            {field(...C.name, CUSTOMER.first, C.nameTap)}
            <div className="mn-lbl" style={{marginTop: 8}}>الواتساب</div>
            <div style={{display: 'flex', gap: 8}}>
              <div className="mn-in mn-cc">🇧🇭 +973</div>
              <div style={{flex: 1, direction: 'ltr'}}>{field(...C.phone, CUSTOMER.phone, C.phoneTap)}</div>
            </div>
            <div className="mn-hint" style={{marginTop: 8}}>نستخدم رقم الواتساب هذا عشان نرسل لك فاتورة وبطاقة KOUB لهالطلب.</div>
          </div>
          <div style={{position: 'absolute', top: 640, left: 0, right: 0}}>
            <div className="mn-cta" style={pr(t, C.pay)}>ادفع · {fils(total)}</div>
            <div className="mn-hint" style={{textAlign: 'center'}}>زر الدفع يفتح لك صفحة EazyPay الآمنة: بطاقة، بنفت أو Apple Pay.</div>
          </div>
        </div>
      </div>
    </>
  );
};

const Method = ({on, title, sub, badge}: {on: boolean; title: string; sub: string; badge?: string}) => (
  <div className={`mn-meth${on ? ' on' : ''}`}><span className="r" /><div className="tx"><strong>{title}</strong><small>{sub}</small></div>{badge ? <span className="mn-badge">{badge}</span> : null}</div>
);

/** The order-pay page for menu orders (order-ahead.php): dark intro, order table, payment methods. */
export const PaymentPage = ({t}: {t: number}) => {
  const P = T.payment, total = DRINK.price + SWEET.price, on = t >= P.method;
  return (
    <div className="mn-pay">
      <div className="mn-ph"><h1>الدفع</h1><Img src={staticFile('brand/logo.png')} style={{height: 22}} /></div>
      <div className="mn-intro"><b>KOUB · الرفاع</b><strong>{fils(total)}</strong><span>بعد الدفع نجهّزه ونطلّعه لسيارتك</span></div>
      <div className="mn-tbl">
        <div><span>{DRINK.name} × 1</span><span>{fils(DRINK.price)}</span></div>
        <div><span>{SWEET.name} × 1</span><span>{fils(SWEET.price)}</span></div>
        <div style={{fontWeight: 800}}><span>المجموع</span><span>{fils(total)}</span></div>
      </div>
      <div className="mn-sec" style={{position: 'absolute', top: 292, right: 16}}>طريقة الدفع</div>
      <div style={{position: 'absolute', top: 324, left: 16, right: 16}}>
        <div style={pr(t, P.method)}><Method on={on} title="EazyPay" sub="بطاقة، بنفت أو Apple Pay" badge="Pay" /></div>
        <Method on={false} title="بنفت • بطاقة خصم محلية" sub="يحوّلك لصفحة بنفت" />
        <Method on={false} title="بطاقة ائتمان • Visa / Mastercard" sub="ادفع الحين واستلم لما يجهز" badge="VISA" />
      </div>
      <div className="mn-cta" style={{position: 'absolute', top: 668, left: 16, right: 16, ...pr(t, P.pay)}}>ادفع {fils(total)}</div>
    </div>
  );
};

/** /o/<token>: order number, live state with a 4-step bar, items. Updates by itself. */
export const StatusPage = ({t}: {t: number}) => {
  const S = T.status;
  const state = t < S.making ? ['ننتظر تأكيد الدفع', 'Waiting for payment confirmation', 1]
    : t < S.ready ? ['نحضّر طلبك ☕', 'We are making it', 2] : ['طلبك جاهز، جايينك للسيارة 🚗', 'Ready, coming out to your car', 3];
  const change = t < S.making ? S.at : t < S.ready ? S.making : S.ready;
  const pop = back(seg(t, change, change + 0.4));
  const done = t >= S.ready;
  return (
    <div className="mn-st">
      <Img src={staticFile('brand/logo.png')} />
      <div className="mn-card"><small>رقم طلبك · Your number</small><div className="mn-no">{CUSTOMER.orderNo}</div></div>
      <div className="mn-card" style={{background: done ? '#2B2118' : '#fff', color: done ? '#F7F3EC' : undefined}}>
        <div className="mn-state" style={{transform: `scale(${lerp(0.85, 1, pop)})`, opacity: clamp(pop * 1.5)}}>{state[0]}</div>
        <div className="mn-where" style={{color: done ? '#D9CBB6' : undefined}}>{state[1]}</div>
        <div className="mn-bars">{[1, 2, 3, 4].map((k) => <i key={k} className={k <= (state[2] as number) ? 'on' : ''} style={done && k <= 3 ? {background: '#C9A46A'} : undefined} />)}</div>
      </div>
      <div className="mn-card" style={{textAlign: 'right'}}>
        <div className="mn-it"><b>{DRINK.name} · بارد</b><span>✓</span></div>
        <div className="mn-it"><b>{SWEET.name}</b><span>✓</span></div>
      </div>
      <div className="mn-up">تتحدث الصفحة بروحها · Updates by itself</div>
    </div>
  );
};

/** WhatsApp receipt notification (app-pos.php template, Arabic). Drawn above the page. */
export const ReceiptBanner = ({t}: {t: number}) => {
  const [a, b] = T.status.whatsapp, n = easeOut(seg(t, a, a + 0.45)), o = easeInOut(seg(t, b, b + 0.4));
  if (n <= 0 || o >= 1) return null;
  return (
    <div style={{position: 'absolute', top: 54, left: 10, right: 10, zIndex: 40, borderRadius: 20, background: 'rgba(250,247,242,.97)', boxShadow: '0 12px 30px rgba(0,0,0,.18)',
      padding: '11px 13px', display: 'flex', gap: 10, alignItems: 'flex-start', fontFamily: 'Manrope, Noto', direction: 'rtl', ...show(1 - o, 0, (1 - n) * -110)}}>
      <svg width="34" height="34" viewBox="0 0 40 40" style={{flex: 'none'}}><rect width="40" height="40" rx="9" fill="#25D366" /><path d="M20 9a11 11 0 0 0-9.5 16.5L9 31l5.7-1.5A11 11 0 1 0 20 9z" fill="none" stroke="#fff" strokeWidth="2.4" /></svg>
      <div style={{flex: 1}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 12.5, fontWeight: 800}}><span>KOUB</span><span style={{color: '#8a8178', fontWeight: 500, fontSize: 11}}>الحين</span></div>
        <div style={{fontSize: 12, lineHeight: 1.45, color: '#2b2b2b'}}>هلا {CUSTOMER.first}، شكراً لزيارتك KOUB 🤎 مرفق إيصال طلبك…</div>
      </div>
    </div>
  );
};
