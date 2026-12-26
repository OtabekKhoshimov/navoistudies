# navoistudies.org

Alisher Navoiy merosi platformasi. Statik sayt, tashqi kutubxonasiz. Toʻrt til: oʻzbek (ildizda), ingliz, rus, turk.

## Yigʻish

```bash
node build.mjs
```

Natija `dist/` papkasida. Fayl sifatida ochiladigan koʻrinish uchun: `PREVIEW=1 node build.mjs`.

## Tuzilishi

| Fayl | Vazifasi |
|---|---|
| `content/works.mjs` | 34 asar: nomi, sanasi, sana asosi, hajmi, MAT tomi, Revan 808 varaqlari |
| `content/site.mjs` | Interfeys matnlari, hayot yoʻli, kulliyotlar, nashrlar, manbalar |
| `content/excerpts.json` | 367 parcha, har birida nashr sahifasi |
| `build.mjs` | Sahifalar, sitemap, TEI/CSV/JSON maʼlumotlar |
| `static/` | Uslub, skript, shriftlar (OFL), rasmlar |
| `content/articles.mjs` | Hayoti haqida qisqa maqolalar (4 tilda) |
| `tools/ornament.mjs` | Bezaklar: shamsa, kitob muqovasi, koshin, belgi (`node tools/ornament.mjs`) |

Koʻp tilli qiymatlar tartibi doim `[uz, en, ru, tr]`. Oʻzbekcha matn isloh qilingan imloda (ş, ç, ö, ğ) yoziladi; amaldagi imlo saytda avtomatik koʻrsatiladi.

## Parcha qoʻshish

`content/excerpts.json` ichiga:

```json
{"w": "fs", "l": ["birinchi misra", "ikkinchi misra"], "p": "554", "v": 4, "n": 861, "id": "fs-q091"}
```

`w` asar kodi, `p` MAT sahifasi. `id` eʼlon qilingach oʻzgarmaydi: iqtiboslar unga tayanadi.

## Toʻliq matnlar

Hozircha yoʻq. Tasdiqlangan elektron nashr (100 jildlikning DOCX yoki TEI fayllari) kelganda qoʻshiladi. Tekshirilmagan matn yoki OCR eʼlon qilinmaydi.

## Domenga chiqarish

Hozir sayt hech qayerga chiqmaydi: workflow faqat qoʻlda ishga tushadi.

1. GitHub Pages bepul tarifda faqat ochiq repozitoriyda ishlaydi. Yo repozitoriyni ochiq qiling, yo pullik tarifga oʻting.
2. Settings → Pages → Source: **GitHub Actions**.
3. Domen DNS yozuvlari: `A` 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` uchun `CNAME` `otabekkhoshimov.github.io`.
4. Settings → Pages → Custom domain: `navoistudies.org`, soʻng **Enforce HTTPS**.
5. Actions → **Saytni chiqarish** → Run workflow. Keyin har push'da avtomatik chiqishi uchun `.github/workflows/pages.yml` ichida `push` qismini oching.

## Statistika

Google Analytics 4 `build.mjs` ichidagi `GA_ID` orqali ulanadi (`G-...`). Boʻsh boʻlsa, sahifalarga hech qanday kod qoʻyilmaydi. Sinov nashrlarida (`DRAFT`, `PREVIEW`) doim oʻchiq.

## Shrift

`static/fonts/nastaliq.woff2` faqat kerakli arab harflari bilan yengillashtirilgan (`tools/nastaliq.txt`). Yangi harf kerak boʻlsa, uni shu faylga qoʻshing va qayta yarating:

```bash
pyftsubset tools/nastaliq-full.woff2 --text-file=tools/nastaliq.txt --layout-features='*' --flavor=woff2 --output-file=static/fonts/nastaliq.woff2
```
