// Interfeys matnlari va bo'lim ma'lumotlari. Til tartibi: [uz, en, ru, tr].
export const langs = [
  {code:'uz',dir:'',name:'Özbekça',short:'UZ'},{code:'en',dir:'en/',name:'English',short:'EN'},
  {code:'ru',dir:'ru/',name:'Русский',short:'RU'},{code:'tr',dir:'tr/',name:'Türkçe',short:'TR'}];
export const ui = {
 name:['Alişer Navoiy','Alisher Navoi','Алишер Навои','Ali Şîr Nevâyî'],
 tagline:['Xalqaro navoiyşunoslik platformasi','International Platform for Navoi Studies','Международная платформа навоиведения','Uluslararası Nevâyî Araştırmaları Platformu'],
 triad:['Meros, ilm va tadqiqot','Heritage, scholarship and research','Наследие, наука, исследования','Miras, ilim ve araştırma'],
 skip:['Asosiy matnga ötiş','Skip to content','Перейти к содержанию','İçeriğe geç'],
 menu:['Menyu','Menu','Меню','Menü'], lang:['Til','Language','Язык','Dil'],
 theme:['Tungi yoki yoruğ rejim','Dark or light mode','Тёмная или светлая тема','Koyu veya açık görünüm'],
 script:['Amaldagi imlo','','',''],
 home:['Boş sahifa','Home','Главная','Ana sayfa'],
 n_vol:['100 jildlik','100 volumes','100 томов','100 cilt'], n_works:['Asarlar','Works','Сочинения','Eserler'],
 n_corpus:['Korpus','Corpus','Корпус','Derlem'], n_ms:['Qölyozmalar','Manuscripts','Рукописи','Yazmalar'],
 n_res:['Tadqiqotlar','Research','Исследования','Araştırmalar'], n_life:['Hayoti','Life','Жизнь','Hayatı'],
 n_about:['Loyiha haqida','About','О проекте','Proje hakkında'],
 searchPh:['Navoiy asarlaridan izlang','Search Navoi’s works','Искать в сочинениях Навои','Nevâyî’nin eserlerinde ara'],
 search:['Izlaş','Search','Искать','Ara'],
 // bosh sahifa
 heroP:['Hazrat Alişer Navoiy asarlarining 100 jildlik naşri asosida jahon navoiyşunosligini birlaştiruvçi platforma.','A platform uniting Navoi studies worldwide, founded on the 100-volume edition of the works of Hazrat Alisher Navoi.','Платформа, объединяющая мировое навоиведение на основе 100-томного издания сочинений Хазрата Алишера Навои.','Hazret Ali Şîr Nevâyî’nin eserlerinin 100 ciltlik yayınını temel alan ve dünya Nevâyî araştırmalarını birleştiren platform.'],
 // Tepadagi sinov yozuvi. Olib tashlash uchun build.mjs dagi "beta" qatorini öçiring.
 beta:['Sayt test rejimida işlamoqda.','This site is running in test mode.','Сайт работает в тестовом режиме.','Site test modunda çalışıyor.'],
 n_art:['Maqolalar','Articles','Статьи','Yazılar'],
 artH:['Hayotidan qisqa maqolalar','Short articles on his life','Короткие статьи о жизни','Hayatından kısa yazılar'],
 artP:['Hazrat Navoiy hayotidan qisqa hikoyalar. Har birida voqea qaysi manbaga tayangani körsatilgan.','Short pieces on the life of Hazrat Navoi. Each one names the sources it rests on.','Короткие рассказы о жизни Хазрата Навои. В каждом указано, на какие источники он опирается.','Hazret Nevâyî’nin hayatından kısa yazılar. Her birinde olayın hangi kaynağa dayandığı gösterilir.'],
 artAll:['Barça maqolalar','All articles','Все статьи','Bütün yazılar'], year:['Yil','Year','Год','Yıl'], aPrev:['Oldingi maqola','Previous article','Предыдущая статья','Önceki yazı'], aNext:['Keyingi maqola','Next article','Следующая статья','Sonraki yazı'], artS:['Manbalar','Sources','Источники','Kaynaklar'],
 
 shelfCap:['Yuz jild, bir meros. Zarhal kitoblar — naşr etilgan 1–15-jildlar.','A hundred volumes, one legacy. The gilded spines are volumes 1–15, already published.','Сто томов, одно наследие. Золотые корешки — изданные тома 1–15.','Yüz cilt, tek miras. Parlak sırtlar yayımlanmış 1–15. ciltlerdir.'],
 verseH:['Hikmat','A couplet','Бейт','Beyit'],
 another:['Boşqa bayt','Another couplet','Другой бейт','Başka beyit'],
 worldH:['Asarlar olami','The world of his works','Мир сочинений','Eserler dünyası'],
 worldP:['Devonlardan falsafiy dostonlargaça, tilşunoslikdan tarixgaça. Har bir asarning ilmiy pasporti bor: sanasi, dalili, hajmi va naşri.','From divans to philosophical poems, from linguistics to history. Every work has a scholarly record: date, evidence, extent and edition.','От диванов до философских поэм, от языкознания до истории. У каждого сочинения есть научный паспорт: дата, основание, объём и издание.','Divanlardan felsefî mesnevilere, dilbilimden tarihe. Her eserin ilmî künyesi var: tarih, delil, hacim ve yayın.'],
 allWorks:['Barça asarlar','All works','Все сочинения','Bütün eserler'],
 msH:['Bir qölyozma içidagi yigirma olti asar','Twenty-six works in a single manuscript','Двадцать шесть сочинений в одной рукописи','Tek yazmada yirmi altı eser'],
 msP:['Revan 808 — şoir hayotligida Hirotda köçirilgan kulliyot. 802 varaqning har bir qismi qaysi asarga tegişli ekani quyida körinadi.','Revan 808 is the collected works copied in Herat in the poet’s lifetime. The band below shows how its 802 leaves are divided among the works.','Реван 808 — свод сочинений, переписанный в Герате при жизни поэта. Ниже показано, как его 802 листа распределены между сочинениями.','Revan 808, şairin sağlığında Herat’ta istinsah edilmiş külliyattır. Aşağıda 802 varağın eserlere nasıl dağıldığı görülür.'],
 msMore:['Qölyozmalar bölimi','Go to manuscripts','К разделу рукописей','Yazmalar bölümü'],
 lifeH:['Oltmiş yillik umr','A life of sixty years','Шестьдесят лет жизни','Altmış yıllık ömür'],
 lifeMore:['Hayot yöli va ijod xronologiyasi','Life and chronology of works','Жизнь и хронология творчества','Hayatı ve eserlerinin kronolojisi'],
 
 
 resMore:['Tadqiqotlar bölimi','Go to research','К разделу исследований','Araştırmalar bölümü'],
 // asar
 passport:['Asar pasporti','Record','Паспорт сочинения','Eser künyesi'], date:['Sana','Date','Дата','Tarih'], basis:['Sana asosi','Evidence for the date','Основание датировки','Tarihin dayanağı'],
 meaning:['Maʼnosi','Meaning','Значение','Anlamı'], genre:['Turkum','Group','Раздел','Grup'], extent:['Hajmi','Extent','Объём','Hacim'], ed:['Ilmiy naşr','Edition','Издание','Yayın'],
 edv:['“Mukammal asarlar töplami”, 20 tomlik, %-tom','Complete Works in 20 vols. (Tashkent), vol. %','Полное собрание сочинений в 20 т. (Ташкент), т. %','Mükemmel Eserler Külliyatı, 20 cilt (Taşkent), c. %'],
 inR:['Revan 808 da','In Revan 808','В рукописи Реван 808','Revan 808’de'], leaves:['%-varaqlar','leaves %','листы %','%. varaklar'],
 in100:['100 jildlikda','In the 100 volumes','В 100-томнике','100 ciltte'], vols:['%-jildlar','volumes %','тома %','%. ciltler'],
 idl:['Barqaror ID','Stable ID','Постоянный ID','Kalıcı kimlik'],
 status:['Töliq matn','Full text','Полный текст','Tam metin'], prep:['Tayyorlanmoqda','In preparation','Готовится','Hazırlanıyor'],
 prepP:['Töliq matn tasdiqlangan elektron naşr topşirilgaç eʼlon qilinadi. Hozir manbasi va sahifasi aniq körsatilgan parçalarni öqiş mumkin.','The full text will be published once the approved electronic edition is delivered. For now you can read excerpts with their source and page.','Полный текст будет опубликован после передачи утверждённого электронного издания. Пока доступны отрывки с точным указанием источника и страницы.','Tam metin, onaylı elektronik baskı teslim edilince yayımlanacak. Şimdilik kaynağı ve sayfası belirtilen parçalar okunabilir.'],
 excerpts:['Asardan parçalar','Excerpts','Отрывки','Eserden parçalar'], excN:['ta parça','excerpts','отрывков','parça'],
 origNote:['','The excerpts are in the original Turki, in Latin transliteration.','Отрывки даны на языке оригинала (тюрки) в латинской транслитерации.','Parçalar Türkçe aslıyla, Latin harfleriyle verilmiştir.'],
 noExc:['Bu asardan tekşirilgan parçalar hali kiritilmagan.','No verified excerpts from this work have been added yet.','Проверенные отрывки из этого сочинения пока не добавлены.','Bu eserden doğrulanmış parça henüz eklenmedi.'],
 copy:['Iqtibos oliş','Copy citation','Копировать цитату','Alıntıyı kopyala'], copied:['Nusxalandi','Copied','Скопировано','Kopyalandı'], link:['Havola','Link','Ссылка','Bağlantı'],
 page:['bet','p.','с.','s.'], bigger:['Matnni kattalaştiriş','Larger text','Крупнее','Büyüt'], smaller:['Matnni kiçraytiriş','Smaller text','Мельче','Küçült'],
 prev:['Oldingi asar','Previous work','Предыдущее','Önceki eser'], next:['Keyingi asar','Next work','Следующее','Sonraki eser'],
 worksP:['%n asar beş turkumda. Sanalar qaysi dalilga tayangani har bir asar sahifasida oçiq körsatilgan.','%n works in five groups. Each page states openly what evidence its date rests on.','%n сочинения в пяти разделах. На странице каждого открыто указано, на чём основана датировка.','Beş grupta %n eser. Her sayfada tarihin hangi delile dayandığı açıkça belirtilir.'],
 all:['Barçasi','All','Все','Tümü'], undated:['Sanasi nomaʼlum','Undated','Без даты','Tarihsiz'],
 // 100 jildlik
 volH:['Alişer Navoiy asarlarining 100 jildligi','The hundred-volume Navoi','Стотомное издание Навои','Nevâyî’nin yüz ciltlik eserleri'],
 volP:['Har bir sahifada asl matn, nasriy bayon va luğat beriladigan ommabop naşr. 2025-yilda dastlabki 15 jild çop etildi, işni 2027-yilgaça yakunlaş rejalaştirilgan.','A popular edition giving the original text, a prose paraphrase and a glossary on every page. The first 15 volumes appeared in 2025; completion is planned by 2027.','Популярное издание: на каждой странице оригинал, прозаический пересказ и словарь. Первые 15 томов вышли в 2025 г., завершение запланировано к 2027 г.','Her sayfada asıl metin, nesre çeviri ve sözlük veren popüler baskı. İlk 15 cilt 2025’te çıktı; 2027’ye kadar tamamlanması planlanıyor.'],
 volPick:['Jildni tanlang','Choose a volume','Выберите том','Bir cilt seçin'], vol:['%-jild','Volume %','Том %','%. cilt'],
 pub:['Naşr etilgan','Published','Издан','Yayımlandı'], plan:['Mazmuni hali kiritilmagan','Contents not yet recorded','Состав ещё не внесён','İçeriği henüz girilmedi'],
 planP:['Bu jild tarkibi naşriyot maʼlumoti kelgaç töldiriladi.','The contents of this volume will be added once the publisher’s data arrive.','Состав тома будет внесён после получения данных издательства.','Bu cildin içeriği yayınevi verileri gelince eklenecek.'],
 prepBy:['Naşrga tayyorlaganlar','Prepared by','Подготовили','Yayına hazırlayanlar'], editor:['Masʼul muharrir: M. Muhiddinov','Editor-in-charge: M. Muhiddinov','Ответственный редактор: М. Мухиддинов','Sorumlu editör: M. Muhiddinov'],
 eform:['Elektron şakli','Electronic edition','Электронная версия','Elektronik baskı'], legal:['Huquqiy asos','Legal basis','Правовая основа','Hukukî dayanak'],
 legalP:['Özbekiston Respublikasi Prezidentining 2025-yil 7-fevraldagi PQ-43-son qarori 100 jildlik ommabop naşrni 2025–2027-yillarda, uning elektron va audio şakllarini 2026–2027-yillarda tayyorlaşni nazarda tutadi.','Resolution PQ-43 of the President of the Republic of Uzbekistan, 7 February 2025, provides for the hundred-volume popular edition in 2025–2027 and its electronic and audio forms in 2026–2027.','Постановление Президента Республики Узбекистан № ПП-43 от 7 февраля 2025 г. предусматривает подготовку стотомного издания в 2025–2027 гг., а его электронной и аудиоверсии — в 2026–2027 гг.','Özbekistan Cumhurbaşkanı’nın 7 Şubat 2025 tarihli PQ-43 sayılı kararı, yüz ciltlik baskının 2025–2027’de, elektronik ve sesli biçimlerinin 2026–2027’de hazırlanmasını öngörür.'],
 legalLink:['Qaror matni, lex.uz','Text of the resolution, lex.uz','Текст постановления, lex.uz','Karar metni, lex.uz'],
 // korpus
 corpH:['Matn korpusi','Text corpus','Корпус текстов','Metin derlemi'],
 corpP:['%n ta tekşirilgan parça, %m söz. Qidiruv isloh qilingan, amaldagi va kirill yozuvidagi sörovni birday tuşunadi.','%n verified excerpts, %m words. Search accepts the reformed and current Uzbek Latin scripts and Cyrillic alike.','%n проверенных отрывков, %m слов. Поиск одинаково понимает реформированную и действующую латиницу и кириллицу.','%n doğrulanmış parça, %m kelime. Arama, yenilenmiş ve yürürlükteki Latin alfabesini ve Kirili aynı şekilde anlar.'],
 corpPh:['Masalan: köngul, navo, ишқ','For example: köngul, navo, ишқ','Например: köngul, navo, ишқ','Örneğin: köngul, navo, ишқ'],
 allw:['Barça asarlar','All works','Все сочинения','Bütün eserler'], modeP:['Söz boşi böyiça','Word beginnings','По началу слова','Kelime başına göre'], modeE:['Aniq söz','Exact word','Точное слово','Tam kelime'],
 found:['Topildi: %','Found: %','Найдено: %','Bulundu: %'], none:['Heç narsa topilmadi. Boşqa yozuvda yoki qisqaroq şaklda izlab köring.','Nothing found. Try another spelling or a shorter form.','Ничего не найдено. Попробуйте другое написание или более короткую форму.','Sonuç yok. Başka bir yazım veya daha kısa bir biçim deneyin.'],
 freqH:['Eng köp uçraydigan sözlar','Most frequent words','Самые частые слова','En sık kelimeler'], freqP:['Yordamçi sözlar çiqarib taşlangan. Sözni bosing, barça kontekstlari oçiladi.','Function words are left out. Choose a word to see every context.','Служебные слова исключены. Нажмите на слово, чтобы увидеть все контексты.','Edat ve bağlaçlar çıkarılmıştır. Tüm bağlamlar için bir kelime seçin.'],
 corpMeth:["Korpus hozirça namunaviy: u asarlarning töliq matnini emas, 20 tomlik “Mukammal asarlar töplami”dan sahifasi bilan olingan baytlarni qamraydi. Lemma va morfologik tahlil qöllanmagan, çastota sözşakl böyiça hisoblangan.", "The corpus is a pilot: it covers couplets cited by page from the 20-volume Complete Works, not the full texts. No lemmatisation is applied; frequencies count word forms.", "Корпус пилотный: он охватывает не полные тексты, а бейты со ссылкой на страницы 20-томного «Полного собрания сочинений». Лемматизация не применяется, частота считается по словоформам.", "Derlem şimdilik örnek niteliğindedir: eserlerin tam metnini değil, 20 ciltlik “Mükemmel Eserler Külliyatı”ndan sayfasıyla alınan beyitleri kapsar. Lemma ve biçim çözümlemesi uygulanmamıştır, sıklık sözcük biçimine göre hesaplanmıştır."],
 dl:['Maʼlumotni yuklab oliş','Download the data','Скачать данные','Verileri indir'],
 worksFound:['Asarlar','Works','Сочинения','Eserler'],
 // qo'lyozma
 msPageP:['Navoiy kulliyoti — uning asarlarini bir muqovada jamlagan qölyozma. Quyida jahon fondlaridagi yetti kulliyot va ularning tekşirilgan tavsifi keltirilgan.','A kulliyat gathers Navoi’s works between two covers. Below are seven such manuscripts in collections around the world, with verified descriptions.','Куллийат — рукопись, объединяющая сочинения Навои под одним переплётом. Ниже — семь таких сводов в собраниях мира с проверенными описаниями.','Külliyat, Nevâyî’nin eserlerini tek ciltte toplayan yazmadır. Aşağıda dünya koleksiyonlarındaki yedi külliyat ve doğrulanmış tavsifleri yer alır.'],
 r808H:['Revan 808 ning tuzilişi','The structure of Revan 808','Структура рукописи Реван 808','Revan 808’in yapısı'],
 r808P:['Kotib Darveş Muhammad Toqiy. Nastaʼliq xati, sahifada 27 satr, nazm tört ustunda, 802 varaq, 23,5 × 32 sm. Kolofonlari 901 va 902-yillar.','Copied by Darvish Muhammad Taqi. Nastaliq script, 27 lines to the page, verse in four columns, 802 leaves, 23.5 × 32 cm. Colophons dated 901 and 902 AH.','Переписчик — Дарвиш Мухаммад Таки. Насталик, 27 строк на странице, стихи в четыре столбца, 802 листа, 23,5 × 32 см. Колофоны 901 и 902 гг. х.','Müstensihi Dervîş Muhammed Takî. Nestalik yazı, sayfada 27 satır, manzum kısımlar dört sütun, 802 varak, 23,5 × 32 cm. Ferağ kayıtları 901 ve 902 tarihlidir.'],
 r808S:['Varaqlar körsatkiçi O. Madaliyeva tadqiqoti böyiça.','Foliation after O. Madaliyeva.','Полистная роспись по О. Мадалиевой.','Varak dizini O. Madaliyeva’ya göredir.'],
 kulH:['Jahon fondlaridagi kulliyotlar','Collected works in the world’s libraries','Своды сочинений в библиотеках мира','Dünya kütüphanelerindeki külliyatlar'],
 k1:['Kulliyot','Manuscript','Рукопись','Külliyat'],k2:['Sana va joy','Date and place','Дата и место','Tarih ve yer'],k3:['Kotib','Scribe','Переписчик','Müstensih'],k4:['Asarlar','Works','Сочинений','Eser'],k5:['Varaq','Leaves','Листов','Varak'],
 unk:['nomaʼlum','unknown','неизвестно','bilinmiyor'],
 fondH:['Fondlardagi nusxalar soni','Copies held in collections','Число списков в собраниях','Koleksiyonlardaki nüsha sayısı'],
 fondP:['Raqamlar turli yillarda va turli hisob birligida (nusxa, jild, yozuv) keltirilgan, şuning uçun ularni özaro qöşib yoki soliştirib bölmaydi.','The figures come from different years and count different units (copies, volumes, records), so they cannot be added up or compared directly.','Цифры относятся к разным годам и единицам учёта (списки, тома, записи), поэтому их нельзя суммировать или прямо сравнивать.','Rakamlar farklı yıllara ve sayım birimlerine (nüsha, cilt, kayıt) aittir; toplanamaz ve doğrudan karşılaştırılamaz.'],
 f1:['Fond','Collection','Собрание','Koleksiyon'], f2:['Nusxalar','Copies','Списков','Nüsha'], f3:['Hisob muallifi','Counted by','Автор подсчёта','Sayımı yapan'],
 // hayot
 lifeP:['1441–1501. Şoir, mutafakkir, davlat arbobi va homiy. Har bir voqea yonida uning manbasi körsatilgan.','1441–1501. Poet, thinker, statesman and patron. Each event is given with its source.','1441–1501. Поэт, мыслитель, государственный деятель и меценат. У каждого события указан источник.','1441–1501. Şair, mütefekkir, devlet adamı ve hami. Her olayın yanında kaynağı verilmiştir.'],
 chronH:['Ijod xronologiyasi','Chronology of the works','Хронология творчества','Eserlerin kronolojisi'],
 chronP:['Töliq rangli çiziq: sana şoirning öz taʼrixiga yoki sanali kolofonga tayanadi. Yöl-yöl çiziq: nisbiy dalil yoki tadqiqotçilar xulosasi.','Solid bars: the date rests on the poet’s own chronogram or a dated colophon. Striped bars: indirect evidence or scholarly inference.','Сплошная полоса: дата опирается на хронограмму поэта или датированный колофон. Штриховая: косвенные данные или вывод исследователей.','Dolu çubuk: tarih, şairin kendi kaydına veya tarihli ferağ kaydına dayanır. Çizgili çubuk: dolaylı delil veya araştırmacı çıkarımı.'],
 // tadqiqot
 resPageP:["Navoiyşunoslikning tayanç naşrlari, olimlar avlodlari va yangi ilmiy işlar.", "The key editions, the generations of scholars and recent work.", "Опорные издания, поколения исследователей и новые работы.", "Alanın temel yayınları, araştırmacı kuşakları ve yeni çalışmalar."],
 
 edsH:['Asarlarning köp jildlik naşrlari','Multi-volume editions','Многотомные издания','Çok ciltli yayınlar'],
 genH:['Navoiyşunoslar avlodlari','Generations of scholars','Поколения навоиведов','Araştırmacı kuşakları'],
 genP:["Bu şartli model: davrlar orasidagi çegaralar taxminiy.", "This is a working model; the boundaries between periods are approximate.", "Это условная модель: границы между периодами приблизительны.", "Bu bir çalışma modelidir; dönemler arasındaki sınırlar yaklaşıktır."],
 s_w:['asar','works','сочинения','eser'],s_v:['jild','volumes','томов','cilt'],s_e:['manbali parça','sourced excerpts','фрагментов','kaynaklı parça'],s_k:['qölyozma kulliyot','manuscript collections','рукописных свода','yazma külliyat'],
 studH:['Yangi ilmiy işlar','Recent scholarship','Новые исследования','Yeni bilimsel çalışmalar'],
 catH:['Qölyozma kataloglari','Manuscript catalogues','Каталоги рукописей','Yazma katalogları'],
 // loyiha
 aboutP:['Navoiy merosini yagona raqamli makonda jamlaş, ilmiy asosda tadqiq etiş, erkin mutolaani taʼminlaş va jahon ilmiy jamoatçiligiga taqdim etiş.','To gather Navoi’s legacy in a single digital space, study it on scholarly foundations, make it free to read and present it to the world.','Собрать наследие Навои в едином цифровом пространстве, исследовать его на научной основе, обеспечить свободное чтение и представить мировому научному сообществу.','Nevâyî’nin mirasını tek dijital mekânda toplamak, ilmî esasla incelemek, serbestçe okunmasını sağlamak ve dünya ilim çevrelerine sunmak.'],
 prinH:['Tamoyillar','Principles','Принципы','İlkeler'], procH:['Matn qanday eʼlon qilinadi','How a text is published','Как публикуется текст','Metin nasıl yayımlanır'],
 stH:['Oçiq standartlar','Open standards','Открытые стандарты','Açık standartlar'], srcH:['Foydalanilgan manbalar','Sources','Источники','Kaynaklar'],
 chanH:['Navoiyşunoslik kanallari','Navoi studies channels','Каналы по навоиведению','Nevâyî araştırmaları kanalları'],
 stageH:['Bugungi holat','Where things stand','Текущее состояние','Bugünkü durum'],
 nf:['Sahifa topilmadi','Page not found','Страница не найдена','Sayfa bulunamadı'],
 nfP:['Manzil özgargan yoki notöğri yozilgan bölişi mumkin.','The address may have changed or been mistyped.','Адрес мог измениться или введён с ошибкой.','Adres değişmiş veya yanlış yazılmış olabilir.'],
 foot:['Asl matn, izoh va talqin har doim alohida belgilanadi.','Original text, commentary and interpretation are always marked apart.','Оригинал, комментарий и толкование всегда разграничены.','Asıl metin, açıklama ve yorum daima ayrı gösterilir.'],
};
export const units = {
 poem:['şeʼr','poems','стихотворений','şiir'],ghazal:['ğazal','ghazals','газелей','gazel'],qita:['qitʼa','qitas','кыта','kıta'],rubai:['ruboiy','rubais','рубаи','rubai'],
 qasida:['qasida','qasidas','касыды','kaside'],chapter:['bob','chapters','глав','bölüm'],couplet:['bayt','couplets','бейтов','beyit'],story:['hikoyat','accounts','рассказов','hikâye'],
 hadith:['hadis','hadiths','хадисов','hadis'],wisdom:['hikmat','maxims','изречений','hikmet'],person:['şaxs','persons','персоналий','kişi'],majlis:['majlis','assemblies','собраний','meclis'],
 verb:['feʼl','verbs','глаголов','fiil'],bahr:['bahr','bahrs','бахров','bahir'],metre:['vazn','metres','размеров','vezin'],dynasty:['tabaqa','dynasties','династии','tabaka'],part:['qism','parts','части','bölüm'],letter:['maktub','letters','писем','mektup']};
export const basis = {
 a:['Şoirning öz taʼrixi','The poet’s own date','Датировка самого поэта','Şairin kendi kaydı'],
 r:['Asar içidagi nisbiy dalil','Internal, relative evidence','Косвенные данные самого текста','Metin içi dolaylı delil'],
 k:['Qölyozma kolofoni','Manuscript colophon','Колофон рукописи','Yazmanın ferağ kaydı'],
 s:['Tadqiqotçilar xulosasi','Scholarly inference','Вывод исследователей','Araştırmacı çıkarımı'],
 n:['Aniq dalil yöq','No firm evidence','Твёрдых данных нет','Kesin delil yok']};
export const jild100 = [
 {r:[1,4],w:'gs',by:'O. Davlatov, D. Yusupova'},{r:[5,8],w:'gs',by:'B. Töxliyev, Z. Mamadaliyeva'},{r:[9,15],w:'ns',by:null}];
export const kull = [
 ['Revan 808',['Istanbul, Töpqopi saroyi muzeyi','Istanbul, Topkapı Palace Museum','Стамбул, музей дворца Топкапы','İstanbul, Topkapı Sarayı Müzesi'],'900–905 / 1494–1500',['Hirot','Herat','Герат','Herat'],['Darveş Muhammad Toqiy','Darvish Muhammad Taqi','Дарвиш Мухаммад Таки','Dervîş Muhammed Takî'],'26','802'],
 ['Xanikov 55',['Sankt-Peterburg, Rossiya Milliy kutubxonasi','St Petersburg, National Library of Russia','Санкт-Петербург, РНБ','St. Petersburg, Rusya Millî Kütüphanesi'],'904 / 1499',['Hirot','Herat','Герат','Herat'],null,'13','550'],
 ['Supplément turc 316–317',['Parij, Fransiya Milliy kutubxonasi','Paris, Bibliothèque nationale de France','Париж, Национальная библиотека Франции','Paris, Fransa Millî Kütüphanesi'],'930–933 / 1523–1527',['Hirot','Herat','Герат','Herat'],['Ali Hijroniy','Ali Hijrani','Али Хиджрани','Ali Hicrânî'],'26','470 + 406'],
 ['Fotih 4056',['Istanbul, Sulaymoniya kutubxonasi','Istanbul, Süleymaniye Library','Стамбул, библиотека Сулеймание','İstanbul, Süleymaniye Kütüphanesi'],'XVI (?)',null,null,'26','784 / 787'],
 ['Dorn 558',['Sankt-Peterburg, Rossiya Milliy kutubxonasi','St Petersburg, National Library of Russia','Санкт-Петербург, РНБ','St. Petersburg, Rusya Millî Kütüphanesi'],'1001–1004 / 1592–1596',['Qiziloğoç, Ozarbayjon','Qizilaghaj, Azerbaijan','Кызылагадж, Азербайджан','Kızılağaç, Azerbaycan'],['Nazar Ali Fayziy','Nazar Ali Fayzi','Назар Али Файзи','Nazar Ali Feyzî'],'21','722'],
 ['OR 47',['London, Qirollik Osiyo jamiyati','London, Royal Asiatic Society','Лондон, Королевское азиатское общество','Londra, Royal Asiatic Society'],null,null,null,'16','632'],
 ['H. S. 316',['Toşkent, Şarqşunoslik instituti','Tashkent, Institute of Oriental Studies','Ташкент, Институт востоковедения','Taşkent, Şarkiyat Enstitüsü'],'1240–1245 / 1824–1830',['Koşğar','Kashgar','Кашгар','Kaşgar'],['Abdurahim Koşğariy','Abd al-Rahim Kashghari','Абдурахим Кашгари','Abdurrahim Kâşgarî'],'16','692']];
export const fonds = [
 [['Toşkent, Qölyozmalar instituti (1980)','Tashkent, Institute of Manuscripts (1980)','Ташкент, Институт рукописей (1980)','Taşkent, Yazmalar Enstitüsü (1980)'],254,'M. Hakimov'],
 [['Turkiya kutubxonalari (1958)','Libraries of Türkiye (1958)','Библиотеки Турции (1958)','Türkiye kütüphaneleri (1958)'],91,'A. S. Levend'],
 [['Sankt-Peterburg kutubxonalari','Libraries of St Petersburg','Библиотеки Санкт-Петербурга','St. Petersburg kütüphaneleri'],77,'S. L. Volin'],
 [['Ozarbayjon Qölyozmalar instituti','Azerbaijan, Institute of Manuscripts','Азербайджан, Институт рукописей','Azerbaycan Yazmalar Enstitüsü'],56,'Ə. Najafzoda'],
 [['Tojikiston, Şarq qölyozmalari fondi','Tajikistan, Oriental Manuscripts','Таджикистан, фонд восточных рукописей','Tacikistan, Şark yazmaları fonu'],47,'—'],
 [['Berlin davlat kutubxonasi','Berlin State Library','Берлинская государственная библиотека','Berlin Devlet Kütüphanesi'],29,'CrossAsia'],
 [['Qozon kutubxona va arxivlari','Kazan libraries and archives','Библиотеки и архивы Казани','Kazan kütüphane ve arşivleri'],10,'I. V. Zaytsev']];
export const life = [
 ['1441','9',['Hirotda tuğildi','Born in Herat','Родился в Герате','Herat’ta doğdu'],['844-yil 17-ramazon, 9-fevral.','17 Ramadan 844 AH, 9 February.','17 рамадана 844 г. х., 9 февраля.','17 Ramazan 844, 9 Şubat.'],'“Makorimul-axloq”',1],
 ['1456–1457','',['Maşhadga köçdi','Moves to Mashhad','Переезд в Мешхед','Meşhed’e göç'],['Abulqosim Bobur saroyi bilan birga; 1457-yil 22-martda homiysi vafot etdi.','With the court of Abu’l-Qasim Babur, his patron, who died on 22 March 1457.','Вместе с двором Абулькасима Бабура; 22 марта 1457 г. покровитель умер.','Ebu’l-Kâsım Bâbür’ün sarayıyla birlikte; hamisi 22 Mart 1457’de öldü.'],'“Habibus-siyar”; “Majolisun-nafois”'],
 ['1465–1466','',['“Ilk devon” köçirildi','The First Divan is copied','Переписан «Первый диван»','İlk Divan istinsah edildi'],['Muxlislari jamlagan şeʼrlar xattot Sultonali Maşhadiy qalami bilan kitob böldi. Şu yillarda şoir Samarqandda tahsil oldi.','Verse gathered by admirers became a book in the hand of Sultan-Ali Mashhadi. In these years the poet studied in Samarkand.','Стихи, собранные почитателями, стали книгой, переписанной Султан-Али Мешхеди. В эти годы поэт учился в Самарканде.','Hayranlarının derlediği şiirler Sultan Ali Meşhedî’nin kalemiyle kitap oldu. Bu yıllarda şair Semerkant’ta öğrenim gördü.'],'Kolofon; “Majolisun-nafois”'],
 ['1469','',['Hirotga qaytiş va muhrdorlik','Return to Herat, Keeper of the Seal','Возвращение в Герат, хранитель печати','Herat’a dönüş ve mühürdarlık'],['14-aprelda Husayn Boyqaroga “Hiloliya” qasidasini taqdim etdi va davlat xizmatiga kirdi.','On 14 April he presented the Hilaliya qasida to Husayn Bayqara and entered state service.','14 апреля преподнёс Хусейну Байкаре касыду «Хилалийа» и поступил на государственную службу.','14 Nisan’da Hüseyin Baykara’ya Hilâliye kasidesini sundu ve devlet hizmetine girdi.'],'Xondamir; V. V. Bartold'],
 ['1472','',['Devon amiri','Amir of the divan','Амир дивана','Divan emiri'],['“Amiri kabir” unvoni bilan davlatning eng yuqori mansablaridan biriga tayinlandi.','Appointed to one of the highest offices of state, with the title amir-i kabir.','Назначен на одну из высших должностей государства с титулом «амир-и кабир».','“Emîr-i kebîr” unvanıyla devletin en yüksek makamlarından birine getirildi.'],'Xondamir; V. V. Bartold',1],
 ['1481–1482','',['“Vaqfiya”','The Vaqfiya','«Вакфийа»','Vakfiye'],['Mol-mulkini madrasa, xonaqoh va boşqa xayriya inşootlari uçun vaqf qildi.','He endowed his property to a madrasa, a khanaqah and other charitable foundations.','Завещал своё имущество медресе, ханаке и другим благотворительным учреждениям.','Mülkünü medrese, hankah ve diğer hayır kurumlarına vakfetti.'],'“Vaqfiya”'],
 ['1483–1485','',['“Xamsa” yaratildi','The Khamsa is written','Создана «Хамса»','Hamse yazıldı'],['Beş doston, 25 ming baytdan ortiq. Turkiy tildagi birinçi töliq “Xamsa”.','Five poems, more than 25,000 couplets: the first complete Khamsa in Turki.','Пять поэм, более 25 тысяч бейтов: первая полная «Хамса» на тюркском языке.','Beş mesnevi, yirmi beş binden fazla beyit: Türkçedeki ilk tam Hamse.'],'Dostonlardagi taʼrixlar; Abduljamil nusxasi',1],
 ['1487–1488','',['Astrobod hokimi','Governor of Astarabad','Наместник Астрабада','Esterâbâd valisi'],['1487-yil 15-oktabrda Marvdan yölga çiqdi. 1488-yilda isteʼfo berib, Hirotga qaytdi.','Set out from Merv on 15 October 1487; resigned in 1488 and returned to Herat.','15 октября 1487 г. выехал из Мерва; в 1488 г. подал в отставку и вернулся в Герат.','15 Ekim 1487’de Merv’den yola çıktı; 1488’de istifa edip Herat’a döndü.'],'11-maktub; Xondamir'],
 ['1492','',['Jomiy vafot etdi','Death of Jami','Кончина Джами','Câmî’nin vefatı'],['Ustoz va döst xotirasiga “Xamsatul-mutahayyirin” yozildi.','In memory of his teacher and friend he wrote the Khamsat al-mutahayyirin.','В память о наставнике и друге написана «Хамсат ал-мутахаййирин».','Üstadının ve dostunun anısına Hamsetü’l-mütehayyirîn’i yazdı.'],'“Xamsatul-mutahayyirin”'],
 ['1492–1498','',['“Xazoyinul-maoniy”','The Khazayin al-maani','«Хазаин ал-маани»','Hazâyinü’l-meânî'],['Bir umrlik lirikasini tört devonga jamladi: 2600 ğazal, jami 3132 şeʼr.','A lifetime of lyric verse gathered in four divans: 2,600 ghazals, 3,132 poems in all.','Лирика всей жизни собрана в четыре дивана: 2600 газелей, всего 3132 стихотворения.','Bir ömrün lirik şiirini dört divanda topladı: 2600 gazel, toplam 3132 şiir.'],'H. Sulaymon; M. Hakimov',1],
 ['1498–1499','',['“Lisonut-tayr”','The Language of Birds','«Язык птиц»','Lisânü’t-tayr'],['Yoşlikdan dilga tugilgan orzu: Attorning “Mantiqut-tayr”iga turkiy javob.','A wish cherished since childhood: a Turki answer to Attar’s Conference of the Birds.','Мечта, хранимая с детства: тюркский ответ на «Мантик ат-тайр» Аттара.','Çocukluktan beri gönlünde taşıdığı dilek: Attâr’ın Mantıku’t-tayr’ına Türkçe cevap.'],'“Lisonut-tayr”'],
 ['1501','',['Hirotda vafot etdi','Dies in Herat','Скончался в Герате','Herat’ta vefat etti'],['906-yil 12-jumodul-oxir, 3-yanvar, yakşanba tongi.','12 Jumada al-akhira 906 AH, at dawn on Sunday 3 January.','12 джумада ал-ахира 906 г. х., на рассвете в воскресенье 3 января.','12 Cemâziyelâhir 906, 3 Ocak Pazar sabahı.'],'“Makorimul-axloq”',1]];
export const eds = [
 ['1963–1968',15,['“Asarlar”','Works','«Сочинения»','Eserler'],['Merosni keng kitobxonga yetkazgan ilk töplam; mafkuraviy qisqartirişlar bilan.','The first set for a wide readership, with ideological cuts.','Первое собрание для широкого читателя, с идеологическими сокращениями.','Geniş okura ulaşan ilk külliyat; ideolojik kısaltmalarla.']],
 ['1987–2003',20,['“Mukammal asarlar töplami”','Complete Works','«Полное собрание сочинений»','Mükemmel Eserler Külliyatı'],['Meros matnini birinçi marta töliq bergan naşr. Platformadagi parçalar sahifalari şu naşr böyiça.','The first edition to give the whole corpus. Page references on this platform follow it.','Первое издание, давшее наследие целиком. Ссылки на страницы на платформе даны по нему.','Mirası ilk kez bütünüyle veren yayın. Platformdaki sayfa numaraları buna göredir.']],
 ['2011',10,['“Töla asarlar töplami”','Collected Works','«Собрание сочинений»','Toplu Eserler'],['20 tomlik asosidagi qayta naşr.','A reissue based on the 20-volume edition.','Переиздание на основе 20-томника.','20 ciltlik yayına dayanan yeni baskı.']],
 ['2021–2022',30,['“Istiqlol davri özbek navoiyşunosligi”','Uzbek Navoi Studies of the Independence Era','«Узбекское навоиведение периода независимости»','Bağımsızlık Dönemi Özbek Nevâyî Araştırmaları'],['Mustaqillik davri tadqiqotlari töplami.','A collection of research from the independence period.','Свод исследований периода независимости.','Bağımsızlık dönemi araştırmalarının toplamı.']],
 ['2025–',100,['“Asarlar”, 100 jildlik','Works in 100 volumes','«Сочинения» в 100 томах','Eserler, 100 cilt'],['Asl matn, nasriy bayon va luğat bilan ommabop naşr; davom etmoqda.','A popular edition with original, prose paraphrase and glossary; in progress.','Популярное издание с оригиналом, прозаическим пересказом и словарём; продолжается.','Asıl metin, nesir ve sözlükle popüler yayın; sürüyor.']]];
export const gens = [
 ['1920–1950',['Asosçilar','The founders','Основатели','Kurucular'],'A. Fitrat, Y. E. Bertels, O. Şarafiddinov, S. Ayniy, Oybek, A. Saʼdiy, V. Zohidov, I. Sulton, V. Abdullayev'],
 ['1950–1990',['Matn va nazariya avlodi','The generation of text and theory','Поколение текста и теории','Metin ve kuram kuşağı'],'P. Şamsiyev, H. Sulaymon, S. Ğaniyeva, A. Qayumov, A. Hayitmetov, N. Mallayev, A. Rustamov, Y. Isʼhoqov, B. Valixöjayev, A. Abduğafurov, M. Hakimov'],
 ['1990–2020',['Mustaqillik davri avlodi','The independence generation','Поколение независимости','Bağımsızlık kuşağı'],'I. Haqqul, N. Komilov, M. Imomnazarov, Ş. Sirojiddinov, M. Muhiddinov, A. Erkinov, N. Jabborov, S. Olim, D. Salohiy, R. Vohidov']];
const tosh=['Toşkent','Tashkent','Ташкент','Taşkent'];
export const cats = [
 ['1888',['Ç. Riyo (Ch. Rieu)','Ch. Rieu','Ч. Рьё','Ch. Rieu'],['London','London','Лондон','Londra']],
 ['1932–1933',['E. Bloşe (E. Blochet)','E. Blochet','Э. Блоше','E. Blochet'],['Parij','Paris','Париж','Paris']],
 ['1952–1975',['Şarqşunoslik instituti','Institute of Oriental Studies','Институт востоковедения','Şarkiyat Enstitüsü'],tosh],
 ['1958',['A. S. Levend','A. S. Levend','А. С. Левенд','A. S. Levend'],['Anqara','Ankara','Анкара','Ankara']],
 ['1970',['Q. Munirov, A. Nosirov','Q. Munirov, A. Nosirov','К. Муниров, А. Насыров','Q. Munirov, A. Nosirov'],tosh],
 ['1983',['M. Hakimov','M. Hakimov','М. Хакимов','M. Hakimov'],tosh],
 ['1986',['J. Nagiyeva','J. Nagiyeva','Дж. Нагиева','C. Nağıyeva'],['Boku','Baku','Баку','Bakü']],
 ['2015',['E. Birnbaum','E. Birnbaum','Э. Бирнбаум','E. Birnbaum'],['Kanada','Canada','Канада','Kanada']],
 ['2021',['A. Erkinov, O. Madaliyeva','A. Erkinov, O. Madaliyeva','А. Эркинов, О. Мадалиева','A. Erkinov, O. Madaliyeva'],tosh]];
export const principles = [
 [['Öqiş hamma uçun oçiq','Reading is open to all','Чтение открыто для всех','Okuma herkese açık'],['Mutolaa va qidiruv röyxatdan ötişni talab qilmaydi.','No registration is needed to read or search.','Чтение и поиск не требуют регистрации.','Okumak ve aramak için kayıt gerekmez.']],
 [['Har bir maʼlumotning manbasi bor','Every statement has a source','У каждого сведения есть источник','Her bilginin kaynağı var'],['Sana qaysi dalilga, parça qaysi naşrning qaysi sahifasiga tayangani körsatiladi.','We state the evidence behind each date and the edition and page behind each excerpt.','Указано, на чём основана дата и из какого издания и страницы взят отрывок.','Tarihin hangi delile, parçanın hangi yayının hangi sayfasına dayandığı gösterilir.']],
 [['Kamçilik yaşirilmaydi','Gaps are not hidden','Пробелы не скрываются','Eksik gizlenmez'],['Mavjud, tayyorlanmoqda, nomaʼlum: har bir holat öz nomi bilan ataladi.','Available, in preparation, unknown: each state is called by its name.','Доступно, готовится, неизвестно: каждое состояние названо своим именем.','Mevcut, hazırlanıyor, bilinmiyor: her durum kendi adıyla anılır.']],
 [['Asl matn daxlsiz','The original is inviolable','Оригинал неприкосновенен','Asıl metne dokunulmaz'],['Imlo faqat körinişda almaşadi, saqlangan matn özgarmaydi.','Spelling changes only on screen; the stored text does not.','Орфография меняется только на экране, хранимый текст неизменен.','İmla yalnız görünümde değişir, saklanan metin değişmez.']]];
export const steps = [
 [['Qabul','Intake','Приём','Kabul'],['Naşriyotdan sifatli matn va huquq maʼlumotlari olinadi.','A sound text and rights information come from the publisher.','От издательства поступают качественный текст и сведения о правах.','Yayınevinden nitelikli metin ve hak bilgileri alınır.']],
 [['Tuzilmalaş','Structuring','Структурирование','Yapılandırma'],['Bob, ğazal, bayt va izohlar ajratiladi.','Chapters, ghazals, couplets and notes are separated.','Выделяются главы, газели, бейты и комментарии.','Bölüm, gazel, beyit ve notlar ayrılır.']],
 [['Tekşiriş','Collation','Сверка','Karşılaştırma'],['Matn manbaga soliştiriladi. Avtomatik tanilgan matn inson tekşiruvisiz çiqmaydi.','The text is checked against its source. Machine-read text never appears without human review.','Текст сверяется с источником. Распознанный машиной текст не публикуется без проверки человеком.','Metin kaynağıyla karşılaştırılır. Makineyle okunmuş metin insan denetimi olmadan çıkmaz.']],
 [['Kodlaş','Encoding','Кодирование','Kodlama'],['Segment, nom va variantlar TEI böyiça belgilanadi.','Segments, names and variants are marked up in TEI.','Сегменты, имена и варианты размечаются по TEI.','Bölüt, ad ve varyantlar TEI’ye göre işaretlenir.']],
 [['Tasdiq','Approval','Утверждение','Onay'],['Matnşunos va masʼul muharrir versiyani tasdiqlaydi.','A textual scholar and the editor-in-charge approve the version.','Версию утверждают текстолог и ответственный редактор.','Metin uzmanı ve sorumlu editör sürümü onaylar.']],
 [['Eʼlon','Publication','Публикация','Yayın'],['Matn barqaror havola, versiya va iqtibos bilan çiqadi.','The text appears with a stable link, version and citation.','Текст выходит с постоянной ссылкой, версией и цитатой.','Metin kalıcı bağlantı, sürüm ve atıfla çıkar.']]];
export const stage = [
 ['ok',['Asarlar katalogi va ilmiy pasportlar','Catalogue of works and scholarly records','Каталог сочинений и научные паспорта','Eser kataloğu ve künyeler']],
 ['ok',['Manbali parçalar, qidiruv va oçiq maʼlumot','Sourced excerpts, search and open data','Отрывки с источниками, поиск и открытые данные','Kaynaklı parçalar, arama ve açık veri']],
 ['ok',['Kulliyotlar tavsifi va ijod xronologiyasi','Manuscript descriptions and chronology','Описание сводов и хронология творчества','Külliyat tavsifleri ve kronoloji']],
 ['wip',['Asarlarning töliq matni, nasriy bayon va luğat','Full texts, prose paraphrase and glossary','Полные тексты, пересказ и словарь','Tam metinler, nesre çeviri ve sözlük']],
 ['wip',['Audio, EPUB va qölyozma tasvirlari','Audio, EPUB and manuscript images','Аудио, EPUB и изображения рукописей','Ses, EPUB ve yazma görüntüleri']],
 ['wip',['Ilmiy kengaş tarkibi va aloqa manzili','Academic board and contact address','Состав учёного совета и контакты','Bilim kurulu ve iletişim adresi']]];
export const standards = [['TEI P5','https://www.tei-c.org/guidelines/p5/'],['EPUB 3','https://www.w3.org/publishing/epub3/'],['IIIF Presentation 3','https://iiif.io/api/presentation/3/'],['WCAG 2.2 AA','https://www.w3.org/TR/WCAG22/'],['Universal Dependencies','https://universaldependencies.org/'],['Dublin Core','https://www.dublincore.org/specifications/dublin-core/dcmi-terms/']];
export const channels = [['Navoiyşunoslik','https://t.me/navoiyshunoslik_rasmiy'],['Filologik manbalar','https://t.me/filologik_manbalar_kanali'],['Matn, manba, manbaşunoslik','https://t.me/matn_manba_manbashunoslik_maqola']];
export const sources = [
 'Алишер Навоий. Мукаммал асарлар тўплами. Йигирма томлик. Тошкент: Фан, 1987–2003.',
 'Alisher Navoiy. Asarlar: 100 jildlik. 1–15-jildlar. Toshkent: Azmir Nashr Print, 2025.',
 'Navoi Studies: ilmiy konsepsiya va raqamli meʼmorlik. Muhokama uçun loyiha 1.0. Toşkent, 2026.'];

/* Alohida asarga bagʻishlangan yangi ilmiy ishlar: [asar, yil, muallif, nom, tavsif, havola] */
export const studies = [
 ['ha','2024',['Akrom Malik','Akrom Malik','Акром Малик','Akrom Malik'],['“Hayratul-abror” şarhi','Commentary on the Hayrat al-abrar','Комментарий к «Хайрат ал-абрар»','Hayretü’l-ebrâr Şerhi'],['Asl matn, nasriy bayon, izohlar va luğat. “TAVFIQNAŞR”.','Original text, prose rendering, notes and glossary. TAVFIQNASHR.','Оригинал, прозаическое изложение, примечания и словарь. TAVFIQNASHR.','Asıl metin, nesre çeviri, notlar ve sözlük. TAVFIQNASHR.'],'https://akrommalik.uz/loyihalar/'],
 ['gs','2026',['Akrom Malik','Akrom Malik','Акром Малик','Akrom Malik'],['“Ğaroyibus-siğar” devoni kontekstining nazariy masalalari','Theoretical questions of context in the Gharaib al-sighar','Теоретические вопросы контекста дивана «Гараиб ас-сигар»','Garâibü’s-sıgar divanı bağlamının kuramsal meseleleri'],['PhD dissertatsiyasi. Alişer Navoiy nomidagi Toşkent davlat özbek tili va adabiyoti universiteti.','PhD dissertation. Alisher Navoi Tashkent State University of Uzbek Language and Literature.','Диссертация PhD. Ташкентский государственный университет узбекского языка и литературы имени Алишера Навои.','Doktora tezi. Ali Şir Nevâyî Taşkent Devlet Özbek Dili ve Edebiyatı Üniversitesi.'],'https://akrommalik.uz/haqida/'],
];
