# Screens for the MenuOrder video

The phone screens of `MenuOrder` are screenshots of the approved menu, koubbh.com/shop/menu: the app's own
screen (`Mbina017/koub-app-private`, `src/app/shop/menu.tsx`, branch `codex/ios-till-wallet-testflight-candidate`).

1. In koub-app-private: `npm ci`, then `KOUB_WEB_BASE=/ npx expo export -p web --output-dir <dist>`.
2. `node serve.js <dist>`. It must listen on port 8081, the only local origin the site's CORS allows for the live menu API.
3. `node flow.js` and `node tabs.js` (Playwright, 390 × 752, ×3, Arabic). These capture the menu, item sheet, basket
   and checkout. They abort every non-GET request to the site and every analytics host. Pay is never pressed: no order is made.
4. Order page: `php order-page.php > o.html` (the site's `/o/` template from koub-site `shop-bar.php` lines 418–515,
   with an invented order). Copy the theme logo to `assets/`, then run `node order-page.js`.
5. Resize the shots to 780 × 1504 WebP into `public/img/app/`.

Customer details typed (سارة, 12345, 3XXX XXXX) and order #27 are invented.
