// On-screen text for the menu video, copied from Mbina017/koub-site (Arabic page, ?lang=ar):
// - menu page, basket, checkout: themes/koub-exact-woo/menu-page.php, assets/koub-menu-order.js
// - item names and notes: menu.php; Spanish Latte hot/iced, milk and sweetness choices: menu-temps.php
// - payment page: plugins/koub-tap/order-ahead.php; car line: themes/koub-exact-woo/checkout.php:71
// - status page: plugins/koub-tap/shop-bar.php; WhatsApp receipt: plugins/koub-tap/app-pos.php
// Prices: public store API (wc/store/v1/products), checked 2026-12-11. The menu shows 3 decimals: 1.800 د.ب.
// Customer, plate and order number are invented.
export const fils = (n: number) => `${(n / 1000).toFixed(3)} د.ب`;

export const MENU_ROWS: {img: string; name: string; note?: string; price: number; from?: boolean}[] = [
  {img: 'espresso-double', name: 'إسبريسو دبل', price: 1200},
  {img: 'americano', name: 'أمريكانو', price: 1500, from: true},
  {img: 'cortado', name: 'كورتادو', price: 1400},
  {img: 'flat-white-hot', name: 'فلات وايت', price: 1600},
  {img: 'cappuccino-hot', name: 'كابتشينو', price: 1600},
  {img: 'latte-iced', name: 'لاتيه', price: 1700, from: true},
  {img: 'spanish-latte-iced', name: 'سبانش لاتيه', note: 'حار 8 أونص · بارد 12 أونص', price: 1800, from: true},
  {img: 'v60', name: 'V60 · كلاسيك', note: 'كولومبيا · إثيوبيا', price: 1900},
];
export const TABS = [['espresso-double', 'قهوة'], ['karak', 'شاي'], ['tiramisu', 'حلويات'], ['mug', 'ماق كوب']] as const;

export const DRINK = {name: 'سبانش لاتيه', price: 1800, choice: 'بارد · 12 أونص · حلا أقل'};
export const SWEET = {name: 'تيراميسو', price: 2300};
export const CUSTOMER = {first: 'سارة', plate: '12345', phone: '3XXX XXXX', orderNo: 27};
