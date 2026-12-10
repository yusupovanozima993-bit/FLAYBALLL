# FLYBALL: telefon (APK) va yangilanish tizimi

## Qanday ishlaydi
- O'yin APK ichida to'liq bor (internetsiz ham ochiladi).
- Siz o'yinni yangilab saytga (GitHub Pages) yuklaysiz. Telefonlarda o'yin ochilganda (va har 10 daqiqada) `version.json` tekshiriladi.
- Yangi versiya bo'lsa tepada banner chiqadi: "Yangilanish chiqdi" va "Yuklab olish" tugmasi. Faqat o'zgargan fayllar yuklanadi (odatda ~100 KB; 25 MB lik model fayli o'zgarmasa qayta yuklanmaydi).
- Yuklangach "Qayta ishga tushirish" bosiladi. Yangi versiya ishlamasa, o'zi eskisiga qaytadi.
- Bu faqat o'yin ochiq paytda tekshirish. O'yin yopiq turganda bildirishnoma (push) yuborish uchun Firebase kerak, hozircha yo'q.

## 1-marta sozlash
1. GitHub'da yangi repo oching (masalan `flyball`) va shu papkadagi hammasini yuklang.
2. Repo > Settings > Pages > Source: GitHub Actions.
3. `www/config.js` ichida `updateUrl` ni yozing: `https://FOYDALANUVCHI.github.io/flyball/version.json`
4. Actions > "APK yig'ish" > Run workflow. Tugagach "FLYBALL-apk" ichidan `app-debug.apk` ni yuklab telefonga o'rnating (noma'lum manbadan o'rnatishga ruxsat bering).

## Har safar yangilash
1. `www/game.js` (yoki `ui.html`, `ui.css`) ni yangilang.
2. `python3 tools/publish.py "Nima o'zgardi"` (`version.json` yangilanadi).
3. GitHub'ga push qiling. Bir-ikki daqiqada telefonlarda banner chiqadi.

## Eslatma
- APK ni qayta yig'ish faqat ikonka yoki telefon ruxsatlari o'zgarganda kerak.
- APK "debug" imzosi bilan. Play Market uchun alohida imzo (keystore) kerak.
- `www/` ni istalgan saytga qo'ysangiz, brauzerda ham ishlaydi.
