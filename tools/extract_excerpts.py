"""Monografiya matnidan (pandoc markdown) manbasi ko'rsatilgan baytlarni ajratadi.

Ishlatish: python3 -I extract_excerpts.py <j1..j5.md turgan papka> <chiqish.json>
Faqat "Mukammal asarlar to'plami" sahifasi snoskada aniq ko'rsatilgan nazmiy iqtiboslar olinadi.
"""
import json, re, sys
src, dst = sys.argv[1:3]
# snoska boshi -> asar ID (nazmiy asarlar; nasriy asarlarda o'zga shoir baytlari ham kelgani uchun olinmaydi)
W = [('Хамса. Фарҳод ва Ширин','fs'),('Хамса. Садди Искандарий','si'),('Хамса. Сабъаи сайёр','ss'),
     ('Хамса. Лайли ва Мажнун','lm'),('Хамса. Ҳайратул-аброр','ha'),('Лисон ут-тайр','lt'),
     ('Сирож ул-муслимин','sm'),('Арбаъин','ar'),('Хазойин ул-маоний. Фавойид ул-кибар','fk'),
     ('Хазойин ул-маоний. Ғаройиб ус-сиғар','gs'),('Хазойин ул-маоний. Бадоеъ ул-васат','bv'),
     ('Хазойин ул-маоний. Наводир уш-шабоб','ns'),('Бадойиъ ул-бидоя','bb'),('Назм ул-жавоҳир','nj'),
     ('Девони Фоний','df'),('Муножот','mj')]
order = [w for _, w in W]
key = lambda s: re.sub(r'[^a-zöğşç]', '', s.lower())
seen, rows = {}, []
for v in range(1, 6):
    t = open(f'{src}/j{v}.md', encoding='utf-8').read()
    notes = dict(re.findall(r'^\[\^(\d+)\]: (.+)$', t, re.M))
    for p in t.split('\n'):
        if p.startswith('[^') or p.startswith('  '): continue
        for m in re.finditer(r'"([^"]{20,420}? / [^"]{8,420}?)"([^"\[.]{0,45})\[\^(\d+)\]', p):
            body, note = m.group(1), notes.get(m.group(3), '')
            if not note.startswith('Алишер Навоий. ') or re.search(r'[\[\]\d(){}*=]', body) or body[0] == ' ': continue
            head = note[len('Алишер Навоий. '):]
            wid = next((w for h, w in W if head.startswith(h + '. --')), None)
            pg = re.match(r'[^;]*?-- Б\. ([\d]+(?: -- \d+)?)(?:\.|$)', head)   # bitta aniq sahifa(lar)
            if not wid or not pg: continue
            lines = [re.sub(r'\s+', ' ', x).replace('--', '—').strip() for x in body.split(' / ')]
            if len(lines) % 2 or len(lines) > 8 or any(not 12 <= len(x) <= 75 for x in lines) or not lines[0][0].isupper(): continue
            k = key(''.join(lines))
            if k in seen: continue
            seen[k] = 1
            rows.append(dict(w=wid, l=lines, p=pg.group(1).replace(' -- ', '–'), v=v, n=int(m.group(3))))
# bir iqtibos boshqasining ichida to'liq bo'lsa, qisqasi tashlanadi
ks = [key(''.join(r['l'])) for r in rows]
rows = [r for i, r in enumerate(rows) if not any(i != j and ks[i] in ks[j] for j in range(len(ks)))]
rows.sort(key=lambda r: (order.index(r['w']), int(re.match(r'\d+', r['p']).group()), r['v'], r['n']))
cnt = {}
for r in rows:
    cnt[r['w']] = cnt.get(r['w'], 0) + 1
    r['id'] = f"{r['w']}-q{cnt[r['w']]:03d}"
json.dump(rows, open(dst, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(rows), cnt)
