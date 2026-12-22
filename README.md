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
| `content/excerpts.json` | 368 parcha, har birida nashr sahifasi va monografiya izohi |
| `build.mjs` | Sahifalar, sitemap, TEI/CSV/JSON maʼlumotlar |
| `static/` | Uslub, skript, shriftlar (OFL), rasmlar |
| `content/articles.mjs` | Hayoti haqida qisqa maqolalar (4 tilda). Monografiya matni saytga qoʻyilmaydi |
| `tools/ornament.mjs` | Bezaklar: shamsa, kitob muqovasi, koshin, belgi (`node tools/ornament.mjs`) |
| `tools/extract_excerpts.py` | Monografiyadan parcha ajratuvchi |

Koʻp tilli qiymatlar tartibi doim `[uz, en, ru, tr]`. Oʻzbekcha matn isloh qilingan imloda (ş, ç, ö, ğ) yoziladi; amaldagi imlo saytda avtomatik koʻrsatiladi.

## Parcha qoʻshish

`content/excerpts.json` ichiga:

```json
{"w": "fs", "l": ["birinchi misra", "ikkinchi misra"], "p": "554", "v": 4, "n": 861, "id": "fs-q091"}
```

`w` asar kodi, `p` MAT sahifasi, `v` va `n` monografiya jildi va izoh raqami. `id` eʼlon qilingach oʻzgarmaydi: iqtiboslar unga tayanadi.

## Toʻliq matnlar

Hozircha yoʻq. Tasdiqlangan elektron nashr (100 jildlikning DOCX yoki TEI fayllari) kelganda qoʻshiladi. Tekshirilmagan matn yoki OCR eʼlon qilinmaydi.

## Domenga chiqarish

Hozir sayt hech qayerga chiqmaydi: workflow faqat qoʻlda ishga tushadi.

1. GitHub Pages bepul tarifda faqat ochiq repozitoriyda ishlaydi. Yo repozitoriyni ochiq qiling, yo pullik tarifga oʻting.
2. Settings → Pages → Source: **GitHub Actions**.
3. Domen DNS yozuvlari: `A` 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `www` uchun `CNAME` `otabekkhoshimov.github.io`.
4. Settings → Pages → Custom domain: `navoistudies.org`, soʻng **Enforce HTTPS**.
5. `.github/workflows/pages.yml` ichidagi `env` qismini olib tashlang (u sinov nashri uchun).
6. Actions → **Saytni chiqarish** → Run workflow. Keyin har push'da avtomatik chiqishi uchun `.github/workflows/pages.yml` ichida `push` qismini oching.
