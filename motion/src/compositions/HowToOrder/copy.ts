// On-screen copy. Store labels are copied from the live site so the video matches it:
//   shop app  → koubbh.com shop bundle (Expo web)
//   bag       → koub-site: themes/koub-exact-woo/assets/koub-advanced-bag.js
//   checkout  → koub-site: themes/koub-exact-woo/assets/koub-checkout-flow.js, koub-tap/order-ahead.php
//   thank you → koub-site: plugins/koub-tap/order-received.php
//   WhatsApp  → koub-site: plugins/koub-tap/branded-messages.php ('confirmed', English template)
// Prices come from the store API (/wp-json/wc/store/v1/products). Customer name and order number are invented.
export const COPY = {
  strip: ['توصيل مجاني داخل البحرين للطلبات من 17 د.ب', 'التوصيل إلى دول الخليج متوفر', 'صُمم في البحرين'],
  addToBag: 'أضف إلى السلة', added: 'انضاف — ضيف ثاني', addedSheet: 'تمت الإضافة إلى سلتك', viewBag: 'السلة', keepBrowsing: 'متابعة التصفح',
  customer: 'سارة أحمد', customerFirst: 'سارة', orderNo: '1048', giftMessage: 'كل عام وأنت بخير، هذا كوبك!', area: 'الرفاع',
};

export type Mug = {slug: string; ar: string; price: number; best?: boolean};
export const MUGS: Mug[] = [
  {slug: 'manama', ar: 'المنامة', price: 8.5},
  {slug: 'muharraq', ar: 'المحرق', price: 8.5, best: true},
  {slug: 'riffa', ar: 'الرفاع', price: 8.5, best: true},
  {slug: 'zallaq', ar: 'الزلاق', price: 8.5, best: true},
  {slug: 'al-qamra', ar: 'القمرة', price: 8.5},
  {slug: 'doha', ar: 'الدوحة', price: 8.5},
];

/** Money the way the dashboard writes it (src/lib/format.ts): Western digits, at least one decimal. */
export const bhd = (v: number) => {
  let s = (Math.round(v * 1000) / 1000).toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
  if (!s.includes('.')) s += '.0';
  return `${s} د.ب`;
};
