# Mutton Maharaja website
Needs Node.js 20.19+ or 22.12+.
    npm install
    npm run dev       # development
    npm run build     # production files in dist/
    npm run preview
## Add your logo and photos (public/images/)
logo.webp, hero-food.webp, and these .jpg files: handi-mutton, handi-chicken, mutton-thali, chicken-thali, sweets, roti, paratha, rice, sattu-litti, keema-litti.
Until a file is added, a burgundy text panel shows in its place.
Prices: src/data/menuData.js. Contact details: src/data/business.js (the WhatsApp order number is also in src/utils/whatsappOrder.js).

## Add or remove menu items (no login)
1. Open your-site/#/MuttonMaharajaCNTRL
2. Add or remove items, then tap "Download menu.json".
3. Upload that file next to index.html on your host (or put it in public/ and run npm run build).
Once menu.json exists it replaces the menu in menuData.js.
