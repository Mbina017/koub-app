// The menu video shows the approved menu, koubbh.com/shop/menu: the KOUB app's own screen (Mbina017/koub-app-private,
// src/app/shop/menu.tsx), served on the site by its web build. The phone screens are screenshots of that build, run
// locally against the live menu (GET /wp-json/koub/v1/ahead/menu), Arabic, 390 × 752 points:
// menu, Tea and Sweets tabs, Spanish Latte sheet (Iced, less sweet), basket with the Tiramisu suggestion, checkout to
// the car. Pay was never pressed: no order exists. Recipe: motion/scripts/app-menu/README.md.
// The order page after paying (koubbh.com/o/<code>) is the site's own template (koub-site shop-bar.php) filled with an
// invented order. Customer name, plate, phone and order number are invented.
export const TOTAL = '4.100 د.ب'; // Spanish Latte 1.800 + Tiramisu 2.300, live prices 2026-12-11
export const CUSTOMER = {first: 'سارة', plate: '12345', phone: '3XXX XXXX', orderNo: 27};
