// Asarlar katalogi. Til tartibi hamma joyda: [uz, en, ru, tr].
// Sanalar, hajm va varaqlar: "Navoiyşunoslik asoslari", 1–5-jildlar (asosan 2-jild, 10-bob).
// basis: a = şoirning öz taʼrixi, r = nisbiy dalil, k = qölyozma kolofoni, s = tadqiqotçilar xulosasi
export const groups = {
  lyric: ['Devonlar va lirika','Divans and lyric poetry','Диваны и лирика','Divanlar ve lirik şiir'],
  xamsa: ['“Xamsa”','The Khamsa (Quintet)','«Хамса»','Hamse'],
  irfan: ['Diniy-irfoniy asarlar','Religious and Sufi works','Религиозно-суфийские сочинения','Dinî-tasavvufî eserler'],
  ilm:   ['Ilm, til va tarix','Scholarship, language and history','Наука, язык и история','İlim, dil ve tarih'],
  nasr:  ['Nasr, yodnoma va hujjatlar','Prose, memoirs and documents','Проза, воспоминания и документы','Nesir, hatırat ve belgeler'],
};
const w = (id, g, t, ar, mean, date, range, basis, mat, size, desc, x={}) => ({id,g,t,ar,mean,date,range,basis,mat,size,desc,...x});
export const works = [
w('id','lyric',['Ilk devon','The First Divan','Первый диван','İlk Divan'],'ایلک دیوان',null,'870 / 1465–1466',[1465,1466],'k',null,{poem:434,ghazal:391},[
 'Yoş şoirning şeʼrlarini muxlislari jamlagan töplam. Xattot Sultonali Maşhadiy 1465–1466-yillarda köçirgan nusxasi orqali yetib kelgan; Navoiy lirikasining eng qadimgi sanali guvohi.',
 'A collection of the young poet’s verse gathered by his admirers. It survives in a copy made by the calligrapher Sultan-Ali Mashhadi in 1465–1466, the earliest dated witness to Navoi’s lyric poetry.',
 'Собрание стихов молодого поэта, составленное его почитателями. Дошло в списке каллиграфа Султан-Али Мешхеди 1465–1466 гг. — древнейшем датированном свидетельстве лирики Навои.',
 'Genç şairin şiirlerinin hayranları tarafından derlenmiş mecmuası. Hattat Sultan Ali Meşhedî’nin 1465–1466’da istinsah ettiği nüsha, Nevâyî şiirinin tarihli en eski tanığıdır.']),
w('od','lyric',['Oqqöyunli muxlislar devoni','Divan of the Aq Qoyunlu Admirers','Диван ак-коюнлуских почитателей','Akkoyunlu Hayranları Divanı'],'دیوان',null,'876 / 1471',[1471,1471],'k',null,{poem:229,ghazal:224},[
 'Oqqöyunlilar muhitida şoir işqibozlari tuzgan devon. Xattot Abdurrahim Xorazmiy Anisiy 1471-yil dekabrida köçirgan; şoir şuhrati Xurosondan taşqariga erta yoyilganini körsatadi.',
 'A divan compiled by admirers in the Aq Qoyunlu realm and copied by Abd al-Rahim Khwarazmi Anisi in December 1471. It shows how early the poet’s fame had spread beyond Khurasan.',
 'Диван, составленный почитателями поэта в среде Ак-Коюнлу и переписанный Абдуррахимом Хорезми Аниси в декабре 1471 г. Показывает, как рано слава поэта вышла за пределы Хорасана.',
 'Akkoyunlu çevresindeki hayranların derlediği, Abdurrahim Harezmî Enîsî’nin Aralık 1471’de istinsah ettiği divan. Şairin ününün Horasan dışına ne kadar erken yayıldığını gösterir.']),
w('bb','lyric',['Badoyiʼul-bidoya','Badayi al-bidaya','Бадаи ал-бидая','Bedâyiʿü’l-bidâye'],'بدایع البدایه',['Badialar ibtidosi','Wonders of the Beginning','Редкости начала','Başlangıcın Güzellikleri'],'1470–1480',[1470,1480],'k',1,{ghazal:731},[
 'Şoirning özi tuzgan birinçi devon, Husayn Boyqaro topşiriği bilan tartib berilgan. Deboçasi devon tuziş tamoyillarini bayon etadi. Hayotlik nusxalari Parij, London, Tehron, Istanbul va Toşkentda saqlanadi.',
 'The first divan arranged by the poet himself, at the request of Sultan Husayn Bayqara. Its preface sets out his principles for composing a divan. Lifetime copies are held in Paris, London, Tehran, Istanbul and Tashkent.',
 'Первый диван, составленный самим поэтом по поручению Хусейна Байкары. В предисловии изложены принципы построения дивана. Прижизненные списки хранятся в Париже, Лондоне, Тегеране, Стамбуле и Ташкенте.',
 'Şairin Hüseyin Baykara’nın isteğiyle bizzat düzenlediği ilk divan. Dibacesi divan tertibinin ilkelerini açıklar. Şairin sağlığında yazılmış nüshaları Paris, Londra, Tahran, İstanbul ve Taşkent’tedir.'],{sizeNote:['1480-yilgi nusxada','in the 1480 copy','в списке 1480 г.','1480 nüshasında']}),
w('nn','lyric',['Navodirun-nihoya','Navadir al-nihaya','Навадир ан-нихая','Nevâdirü’n-nihâye'],'نوادر النهایه',['Nihoyasiz nodirliklar','Rarities Without End','Бесконечные редкости','Sonun Nadirlikleri'],'1485–1488',[1485,1488],'r',2,null,[
 'Şoirning ikkinçi devoni. Keyinçalik “Xazoyinul-maoniy”ga asos bölgan qatlamlardan biri. Nusxalarining özaro munosabati navoiyşunoslikning oçiq masalalaridan sanaladi.',
 'The poet’s second divan and one of the layers from which the Khazayin al-maani was later built. How its surviving copies relate to one another remains an open question.',
 'Второй диван поэта, один из слоёв, на которых позднее построена «Хазаин ал-маани». Соотношение сохранившихся списков остаётся открытым вопросом.',
 'Şairin ikinci divanı; sonradan Hazâyinü’l-meânî’nin dayandığı katmanlardan biri. Nüshaları arasındaki ilişki hâlâ açık bir sorundur.']),
w('gs','lyric',['Ğaroyibus-siğar','Gharayib al-sighar','Гараиб ас-сигар','Garâibü’s-sıgar'],'غرایب الصغر',['Bolalik ğaroyibotlari','Marvels of Childhood','Диковины детства','Çocukluk Gariplikleri'],'897–903 / 1492–1498',[1492,1498],'r',3,{ghazal:650,qita:50,rubai:133},[
 '“Xazoyinul-maoniy” kulliyotining birinçi devoni: umr bahori, yetti-sakkiz yoşdan yigirmagaça bölgan davr ramzi. 650 ğazal arab alifbosi tartibida 31 harf bobiga joylangan.',
 'The first divan of the Khazayin al-maani: the spring of life, standing for the years from seven or eight to twenty. Its 650 ghazals are ordered by the Arabic alphabet in 31 letter-chapters.',
 'Первый диван свода «Хазаин ал-маани»: весна жизни, символ возраста от семи-восьми до двадцати лет. 650 газелей расположены по арабскому алфавиту в 31 разделе.',
 'Hazâyinü’l-meânî külliyatının ilk divanı: ömrün baharı, yedi-sekiz yaşından yirmiye kadarki dönemin simgesi. 650 gazel Arap alfabesine göre 31 harf bölümünde sıralanmıştır.'],{r808:[423,481],jild:[1,8]}),
w('ns','lyric',['Navodiruş-şabob','Navadir al-shabab','Навадир аш-шабаб','Nevâdirü’ş-şebâb'],'نوادر الشباب',['Yigitlik nodirliklari','Rarities of Youth','Редкости юности','Gençlik Nadirlikleri'],'897–903 / 1492–1498',[1492,1498],'r',4,{ghazal:650,qita:50},[
 '“Xazoyinul-maoniy”ning ikkinçi devoni: umr yozi, yigirmadan öttiz beş yoşgaça bölgan davr ramzi. Navoiy uni “şabob” yozida yuz bergan nodir voqealar bilan boğlaydi.',
 'The second divan of the Khazayin al-maani: the summer of life, from twenty to thirty-five, which Navoi links to the rare events of youth.',
 'Второй диван «Хазаин ал-маани»: лето жизни, от двадцати до тридцати пяти лет. Навои связывает его с редкостными событиями молодости.',
 'Hazâyinü’l-meânî’nin ikinci divanı: ömrün yazı, yirmiden otuz beşe kadar olan dönem. Nevâyî onu gençliğin nadir olaylarıyla ilişkilendirir.'],{r808:[482,539],jild:[9,15]}),
w('bv','lyric',['Badoyiʼul-vasat','Badayi al-vasat','Бадаи ал-васат','Bedâyiʿü’l-vasat'],'بدایع الوسط',['Örta yoş badialari','Wonders of Middle Age','Красоты среднего возраста','Orta Yaş Güzellikleri'],'897–903 / 1492–1498',[1492,1498],'r',5,{ghazal:650,qita:60},[
 '“Xazoyinul-maoniy”ning uçinçi devoni: umr kuzi, öttiz beşdan qirq beş yoşgaça bölgan davr ramzi. Işq va şavq mavzulari kamolot yoşi nigohi bilan yoritiladi.',
 'The third divan of the Khazayin al-maani: the autumn of life, from thirty-five to forty-five, where love and longing are seen with a mature eye.',
 'Третий диван «Хазаин ал-маани»: осень жизни, от тридцати пяти до сорока пяти лет. Любовь и томление увидены зрелым взглядом.',
 'Hazâyinü’l-meânî’nin üçüncü divanı: ömrün güzü, otuz beşten kırk beşe kadar. Aşk ve şevk olgunluk çağının gözüyle işlenir.'],{r808:[540,596]}),
w('fk','lyric',['Favoyidul-kibar','Favayid al-kibar','Фаваид ал-кибар','Fevâyidü’l-kiber'],'فواید الکبر',['Keksalik foydalari','Benefits of Old Age','Полезные советы старости','Yaşlılığın Faydaları'],'897–903 / 1492–1498',[1492,1498],'r',6,{ghazal:650,qita:50},[
 '“Xazoyinul-maoniy”ning törtinçi, yakunlovçi devoni: umr qişi, qirq beşdan oltmişga yaqin yoş ramzi. Eng katta şeʼri — 32 bandli “Soqiynoma”.',
 'The fourth and closing divan of the Khazayin al-maani: the winter of life, from forty-five to nearly sixty. Its longest poem is the Saqi-nama in 32 stanzas.',
 'Четвёртый, заключительный диван «Хазаин ал-маани»: зима жизни, от сорока пяти почти до шестидесяти лет. Самое крупное стихотворение — «Сакинаме» в 32 строфах.',
 'Hazâyinü’l-meânî’nin dördüncü ve son divanı: ömrün kışı, kırk beşten altmışa yakın yaşlar. En uzun şiiri 32 bentlik Sâkînâme’dir.'],{r808:[597,658]}),
w('df','lyric',['Devoni Foniy','Divan-i Fani','Диван-и Фани','Dîvân-ı Fânî'],'دیوان فانی',null,'1490',[1490,1500],'s','18–19',{poem:1109,ghazal:554},[
 'Forsiy şeʼrlar devoni, “Foniy” taxallusi bilan yozilgan. Hofiz, Xusrav Dehlaviy, Jomiy va boşqa ustozlar ğazallariga tatabbuʼlar alohida örin tutadi.',
 'The Persian divan, signed with the pen name Fani. Responses to ghazals by Hafiz, Amir Khusraw, Jami and other masters hold a special place in it.',
 'Диван персидских стихов под псевдонимом Фани. Особое место занимают ответы-татаббу на газели Хафиза, Амира Хосрова, Джами и других мастеров.',
 '“Fânî” mahlasıyla yazılmış Farsça şiirler divanı. Hâfız, Emîr Hüsrev, Câmî ve diğer ustaların gazellerine tetebbular özel yer tutar.'],{decade:1}),
w('sz','lyric',['Sittai zaruriya','Sitta-yi zaruriya','Ситта-йи заруриййа','Sitte-i Zarûriyye'],'ستۀ ضروریه',['Olti zarurat','The Six Necessities','Шесть необходимостей','Altı Zaruret'],'902 / 1496–1497',[1496,1497],'a',20,{qasida:6},[
 'Olti forsiy qasidadan iborat turkum. Unga Jomiy yuqori baholagan “Tuhfatul-afkor” (1475) ham kiradi. Turkum hamddan boşlanib, maʼrifiy-axloqiy mavzularni qamraydi.',
 'A cycle of six Persian qasidas, including the Tuhfat al-afkar (1475) that Jami praised. It opens with a hymn to God and moves through ethical and spiritual themes.',
 'Цикл из шести персидских касыд, включая «Тухфат ал-афкар» (1475), высоко оценённую Джами. Открывается славословием и охватывает этические и духовные темы.',
 'Altı Farsça kasideden oluşan dizi; Câmî’nin övdüğü Tuhfetü’l-efkâr (1475) da buradadır. Hamd ile başlar, ahlakî ve manevî konuları işler.']),
w('fa','lyric',['Fusuli arbaa','Fusul-i arbaa','Фусул-и арбаа','Fusûl-i Erbaa'],'فصول اربعه',['Tört fasl','The Four Seasons','Четыре времени года','Dört Mevsim'],null,null,'n',20,{qasida:4},[
 'Bahor, yoz, kuz va qiş tasviriga bağişlangan tört forsiy qasida. Yoziliş sanasi manbalarda qayd etilmagan.',
 'Four Persian qasidas picturing spring, summer, autumn and winter. The sources give no date of composition.',
 'Четыре персидские касыды, посвящённые весне, лету, осени и зиме. Дата написания в источниках не указана.',
 'Bahar, yaz, güz ve kışı anlatan dört Farsça kaside. Yazılış tarihi kaynaklarda belirtilmemiştir.']),
w('ha','xamsa',['Hayratul-abror','Hayrat al-abrar','Хайрат ал-абрар','Hayretü’l-ebrâr'],'حیرت الابرار',['Yaxşi kişilar hayrati','Wonder of the Righteous','Смятение праведных','İyilerin Hayreti'],'888 / 1483',[1483,1483],'a',7,{chapter:63,couplet:3988},[
 '“Xamsa”ning birinçi, falsafiy-axloqiy dostoni. Yigirma maqolatda iymon, adolat, karam, adab, qanoat, vafo va ilm haqida söz boradi, har bir maqolat hikoyat bilan mustahkamlanadi.',
 'The first poem of the Khamsa, philosophical and ethical. Twenty discourses treat faith, justice, generosity, courtesy, contentment, loyalty and learning, each sealed by a tale.',
 'Первая, философско-этическая поэма «Хамсы». Двадцать бесед — о вере, справедливости, щедрости, благовоспитанности, довольстве, верности и знании; каждую завершает притча.',
 'Hamse’nin ilk, felsefî-ahlakî mesnevisi. Yirmi makalede iman, adalet, cömertlik, edep, kanaat, vefa ve ilim işlenir; her makaleyi bir hikâye tamamlar.'],{r808:[176,213]}),
w('fs','xamsa',['Farhod va Şirin','Farhad and Shirin','Фархад и Ширин','Ferhâd ü Şîrîn'],'فرهاد و شیرین',null,'889 / 1484',[1484,1484],'a',8,{chapter:54,couplet:5781},[
 'Çin şahzodasi, hunarmand va olim Farhodning işqi, mehnati va jasorati haqidagi doston. Navoiy anʼanaviy sujet markaziga hukmdor Xusravni emas, Farhodni qöyadi.',
 'The poem of Farhad, a prince of Chin, craftsman and scholar: his love, labour and courage. Navoi moves the centre of the traditional story from King Khusraw to Farhad.',
 'Поэма о любви, труде и мужестве Фархада — китайского царевича, мастера и учёного. Навои переносит центр традиционного сюжета с царя Хосрова на Фархада.',
 'Çin şehzadesi, zanaatkâr ve bilgin Ferhâd’ın aşkını, emeğini ve cesaretini anlatan mesnevi. Nevâyî geleneksel hikâyenin merkezine Hüsrev’i değil, Ferhâd’ı koyar.'],{r808:[250,305]}),
w('lm','xamsa',['Layli va Majnun','Layli and Majnun','Лейли и Меджнун','Leylâ vü Mecnûn'],'لیلی و مجنون',null,'889 / 1484',[1484,1484],'k',9,{chapter:38,couplet:3623},[
 'Arab sahrosida tuğilgan mangu işq qissasi. Qaysning Layliga muhabbati insoniy tuyğudan ilohiy işqqa yuksaliş yöli sifatida kuylanadi.',
 'The timeless love story born in the Arabian desert. Qays’s love for Layli is sung as an ascent from human feeling to divine love.',
 'Вечная история любви, рождённая в аравийской пустыне. Любовь Кайса к Лейли воспета как восхождение от человеческого чувства к божественному.',
 'Arap çölünde doğan ölümsüz aşk hikâyesi. Kays’ın Leylâ’ya sevgisi, beşerî duygudan ilahî aşka yükseliş olarak anlatılır.'],{r808:[214,249]}),
w('ss','xamsa',['Sabʼai sayyor','Saba-yi sayyar','Сабъа-йи сайяр','Sebʿa-i Seyyâr'],'سبعۀ سیار',['Yetti kezuvçi','The Seven Travellers','Семь странников','Yedi Gezgin'],'889 / 1484',[1484,1484],'a',10,{chapter:31,couplet:5009},[
 'Şoh Bahrom va Dilorom qissasi hamda yetti iqlimdan kelgan yetti musofir hikoyasi. Yetti kun, yetti rang va yetti sayyora doston meʼmorligini belgilaydi.',
 'The story of King Bahram and Dilaram, framing seven tales told by seven travellers from seven climes. Seven days, seven colours and seven planets shape its architecture.',
 'История царя Бахрама и Диларам, обрамляющая семь рассказов семи странников из семи климатов. Семь дней, семь цветов и семь планет определяют её архитектуру.',
 'Şah Behrâm ile Dilârâm’ın hikâyesi ve yedi iklimden gelen yedi yolcunun anlatıları. Yedi gün, yedi renk ve yedi gezegen eserin mimarisini kurar.'],{r808:[306,353]}),
w('si','xamsa',['Saddi Iskandariy','Sadd-i Iskandari','Садд-и Искандари','Sedd-i İskenderî'],'سد اسکندری',['Iskandar devori','Alexander’s Wall','Вал Искандара','İskender’in Seddi'],'890 / 1485',[1485,1485],'k',11,{chapter:89,couplet:7215},[
 '“Xamsa”ning eng yirik, yakunlovçi dostoni. Iskandar timsolida odil hukmdor, donişmand va jahongaşta qiyofasi yaratiladi; hikmatlar davlat boşqaruvi va inson qadri haqida.',
 'The longest and final poem of the Khamsa. Through Alexander it draws the just ruler, sage and explorer, with reflections on governance and human worth.',
 'Самая крупная, заключительная поэма «Хамсы». В образе Искандара создан портрет справедливого правителя, мудреца и путешественника; размышления — об управлении и достоинстве человека.',
 'Hamse’nin en uzun ve son mesnevisi. İskender’in şahsında adil hükümdar, bilge ve kâşif portresi çizilir; hikmetler devlet yönetimi ve insan değeri üzerinedir.'],{r808:[354,422]}),
w('lt','irfan',['Lisonut-tayr','Lisan al-tayr','Лисан ат-тайр','Lisânü’t-tayr'],'لسان الطیر',['Quş tili','The Language of Birds','Язык птиц','Kuş Dili'],'904 / 1498–1499',[1498,1499],'a',12,{chapter:193,couplet:3598},[
 'Quşlarning Simurğni izlab yetti vodiydan ötişi haqidagi irfoniy doston. Fariduddin Attorning “Mantiqut-tayr”iga javoban yozilgan, muallif bu yerda “Foniy” nomi bilan söz aytadi.',
 'A mystical poem of the birds who cross seven valleys in search of the Simurgh. Written in answer to Attar’s Conference of the Birds; here the author speaks as Fani.',
 'Мистическая поэма о птицах, преодолевающих семь долин в поисках Симурга. Написана в ответ на «Мантик ат-тайр» Аттара; автор говорит здесь от имени Фани.',
 'Simurg’u aramak için yedi vadiyi aşan kuşların tasavvufî mesnevisi. Attâr’ın Mantıku’t-tayr’ına cevap olarak yazılmıştır; müellif burada “Fânî” adıyla konuşur.'],{r808:[19,54]}),
w('nm','irfan',['Nasoyimul-muhabbat','Nasayim al-muhabbat','Насаим ал-мухаббат','Nesâyimü’l-mahabbe'],'نسایم المحبت',['Muhabbat şabadalari','Breezes of Love','Дуновения любви','Muhabbet Esintileri'],'901 / 1495–1496',[1495,1496],'a',17,{story:770},[
 'Avliyo va maşoyix tazkirasi. Jomiyning “Nafahotul-uns”i turkiyga ögirilib, turk maşoyixi va boşqa zotlar haqidagi maʼlumotlar bilan boyitilgan. Sana — asar boşlangan yil.',
 'A biographical dictionary of saints. Jami’s Nafahat al-uns is rendered into Turki and enriched with accounts of Turkic shaykhs and others. The date marks when work began.',
 'Жизнеописания святых. «Нафахат ал-унс» Джами переложена на тюрки и дополнена сведениями о тюркских шейхах и других подвижниках. Дата — начало работы.',
 'Evliya tezkiresi. Câmî’nin Nefehâtü’l-üns’ü Türkçeye aktarılmış, Türk şeyhleri ve başka zatlarla zenginleştirilmiştir. Tarih, eserin başlandığı yıldır.'],{r808:[55,175]}),
w('mj','irfan',['Munojot','Munajat','Мунаджат','Münâcât'],'مناجات',['Iltijo','Invocation','Мольба','Yakarış'],'1490–1500',[1490,1500],'n',16,null,[
 'Allohga iltijodan iborat sajʼli nasr namunasi. XV–XVI asrlarning uç töliq kulliyoti aynan şu asar bilan oçiladi. Yoziliş sanasi munozarali.',
 'A prayer in rhymed prose. All three complete collected works of the fifteenth and sixteenth centuries open with it. Its date is disputed.',
 'Молитва в рифмованной прозе. Именно ею открываются все три полных свода сочинений XV–XVI вв. Дата написания спорна.',
 'Secili nesirle yazılmış yakarış. XV–XVI. yüzyıllardan kalan üç tam külliyat da bu eserle açılır. Yazılış tarihi tartışmalıdır.'],{r808:[2,3],decade:1,open:1}),
w('ar','irfan',['Arbaʼin (Çihil hadis)','Arbain (Forty Hadiths)','Арбаин (Сорок хадисов)','Erbaîn (Çihl Hadîs)'],'چهل حدیث',['Qirq hadis','Forty Hadiths','Сорок хадисов','Kırk Hadis'],'886 / 1481–1482',[1481,1482],'s',16,{hadith:40},[
 'Qirq hadisning turkiy qitʼalardagi talqini. Jomiyning forsiy “Arbaʼin”idan ilhomlanib yozilgan; mehr, halollik, ota-ona haqqi va insof mavzularini qamraydi.',
 'Forty hadiths interpreted in Turki quatrains, inspired by Jami’s Persian Arbain. Its themes are kindness, honesty, duty to parents and fairness.',
 'Толкование сорока хадисов в тюркских кыта, вдохновлённое персидским «Арбаином» Джами. Темы — милосердие, честность, долг перед родителями, справедливость.',
 'Kırk hadisin Türkçe kıtalarla yorumu; Câmî’nin Farsça Erbaîn’inden ilham alır. Merhamet, dürüstlük, ana baba hakkı ve insaf konularını işler.'],{r808:[6,7]}),
w('sm','irfan',['Sirojul-muslimin','Siraj al-muslimin','Сирадж ал-муслимин','Sirâcü’l-müslimîn'],'سراج المسلمین',['Musulmonlar çiroği','Lamp of the Muslims','Светильник мусульман','Müslümanların Kandili'],'905 / 1499–1500',[1499,1500],'a',16,{couplet:197},[
 'Hanafiy-moturidiy aqida va ibodat asoslarining nazmiy bayoni: eʼtiqod, namoz, zakot, röza va haj. Turkiy öquvçiga dinni sodda va aniq tuşuntiriş uçun yozilgan.',
 'A verse exposition of Hanafi-Maturidi belief and worship: creed, prayer, alms, fasting and pilgrimage, written to explain the faith plainly to Turki readers.',
 'Стихотворное изложение ханафитско-матуридитского вероучения и обрядов: символ веры, молитва, закят, пост и хадж. Написано, чтобы ясно изложить основы веры тюркскому читателю.',
 'Hanefî-Mâturîdî akaidi ve ibadet esaslarının manzum anlatımı: itikat, namaz, zekât, oruç ve hac. Türkçe okura dini sade biçimde anlatmak için yazılmıştır.'],{r808:[8,9]}),
w('nj','irfan',['Nazmul-javohir','Nazm al-javahir','Назм ал-джавахир','Nazmü’l-cevâhir'],'نظم الجواهر',['Gavharlar tizmasi','String of Jewels','Нанизывание жемчужин','Cevherler Dizisi'],'890 / 1485',[1485,1485],'a',15,{wisdom:268},[
 'Hazrat Aliga nisbat berilgan arabça hikmatlarning turkiy ruboiylardagi talqini. Har bir hikmatga tört misrasi ham qofiyadoş bitta ruboiy mos keladi.',
 'Arabic maxims attributed to Ali, rendered as Turki rubais. Each maxim receives one quatrain with all four lines rhyming.',
 'Арабские изречения, приписываемые Али, в форме тюркских рубаи. Каждому изречению соответствует одно четверостишие со сплошной рифмой.',
 'Hz. Ali’ye nispet edilen Arapça hikmetlerin Türkçe rubailerle yorumu. Her hikmete dört mısraı da kafiyeli bir rubai karşılık gelir.'],{r808:[10,18]}),
w('mn','ilm',['Majolisun-nafois','Majalis al-nafais','Маджалис ан-нафаис','Mecâlisü’n-nefâis'],'مجالس النفایس',['Nafis majlislar','Assemblies of the Refined','Собрания избранных','Seçkinler Meclisleri'],'896 / 1490–1491',[1490,1499],'a',13,{person:459,majlis:8},[
 'Turkiy tildagi birinçi şoirlar tazkirasi. Sakkiz majlisda XV asr adabiy muhitining vakillari haqida maʼlumot va baho beriladi. 1497–1499-yillarda qayta tahrir qilingan.',
 'The first biographical anthology of poets in Turki. Eight assemblies record and appraise the literary world of the fifteenth century. Revised in 1497–1499.',
 'Первая антология-тазкира поэтов на тюркском языке. В восьми собраниях даны сведения и оценки литературной среды XV в. Переработана в 1497–1499 гг.',
 'Türkçe yazılmış ilk şairler tezkiresi. Sekiz mecliste XV. yüzyıl edebî çevresinin temsilcileri tanıtılır ve değerlendirilir. 1497–1499’da yeniden düzenlenmiştir.'],{r808:[659,693]}),
w('ml','ilm',['Muhokamatul-luğatayn','Muhakamat al-lughatayn','Мухакамат ал-лугатайн','Muhâkemetü’l-lugateyn'],'محاکمة اللغتین',['Ikki til muhokamasi','Judgement of Two Languages','Суждение о двух языках','İki Dilin Muhakemesi'],'905 / 1499–1500',[1499,1500],'a',16,{verb:100},[
 'Turkiy va forsiy tillarning qiyosiy tahlili. Navoiy yuz feʼl, söz yasaliş va maʼno nozikliklari misolida turkiy tilning yuksak adabiyot tili bölişga töla qodirligini isbotlaydi.',
 'A comparative study of Turki and Persian. With a hundred verbs, word formation and shades of meaning, Navoi argues that Turki is fully equal to great literature.',
 'Сопоставление тюркского и персидского языков. На примере ста глаголов, словообразования и оттенков смысла Навои доказывает, что тюрки вполне достоин высокой литературы.',
 'Türkçe ile Farsçanın karşılaştırması. Nevâyî yüz fiil, söz yapımı ve anlam incelikleriyle Türkçenin yüksek edebiyat dili olmaya tam elverişli olduğunu savunur.'],{r808:[774,781]}),
w('ma','ilm',['Mezonul-avzon','Mizan al-avzan','Мизан ал-авзан','Mîzânü’l-evzân'],'میزان الاوزان',['Vaznlar ölçovi','The Scales of Metres','Весы размеров','Vezinlerin Terazisi'],'1492',[1492,1492],'s',16,{bahr:19,metre:160},[
 'Turkiy aruz nazariyasiga oid risola. Bahr va vaznlar tizimi bilan birga tuyuq, qöşiq, çinga kabi xalqona şeʼr şakllari haqida ham maʼlumot beradi.',
 'A treatise on aruz prosody for Turki verse. Besides the system of metres it records popular forms such as the tuyuq, qoshuq and chinga.',
 'Трактат по теории аруза для тюркского стиха. Наряду с системой размеров описывает народные формы — туюг, кошук, чинга.',
 'Türkçe şiir için aruz risalesi. Bahir ve vezin sisteminin yanında tuyuğ, koşuk, çinge gibi halk şiiri biçimlerini de kaydeder.'],{r808:[750,757],approx:1}),
w('mf','ilm',['Mufradot','Mufradat','Муфрадат','Müfredât'],'مفردات',['Muammo risolasi','Treatise on the Enigma','Трактат о муамма','Muamma Risalesi'],'1485–1490',[1485,1490],'s',null,null,[
 'Forsiy tilda yozilgan muammo janri nazariyasi va amaliyotiga oid risola. Sanasi haqidagi qaraşlar turliça: 1485 yoki 1490-yil.',
 'A Persian treatise on the theory and practice of the muamma, the verse riddle. Opinions on its date differ: 1485 or 1490.',
 'Персидский трактат о теории и практике жанра муамма (стихотворной загадки). Мнения о дате расходятся: 1485 или 1490 г.',
 'Muamma türünün kuramı ve uygulamasına dair Farsça risale. Tarihi konusunda görüşler farklıdır: 1485 veya 1490.']),
w('ta','ilm',['Tarixi anbiyo va hukamo','Tarikh-i anbiya va hukama','Тарих-и анбийа ва хукама','Târîh-i Enbiyâ ve Hükemâ'],'تاریخ انبیا و حکما',['Payğambarlar va hakimlar tarixi','History of Prophets and Sages','История пророков и мудрецов','Peygamberler ve Hakîmler Tarihi'],'1485–1490',[1485,1490],'s',16,null,[
 'Odam alayhissalomdan boşlab payğambarlar, obidlar va hakimlar haqidagi ixçam tarix. Voqealar bayoni baytlar bilan yakunlanadi.',
 'A concise history of prophets, ascetics and sages, beginning with Adam. Its accounts are closed with couplets.',
 'Краткая история пророков, подвижников и мудрецов начиная с Адама. Рассказы завершаются бейтами.',
 'Hz. Âdem’den başlayarak peygamberler, âbidler ve hakîmler üzerine özlü bir tarih. Anlatılar beyitlerle tamamlanır.'],{r808:[694,718]}),
w('tm','ilm',['Tarixi muluki Ajam','Tarikh-i muluk-i Ajam','Тарих-и мулук-и Аджам','Târîh-i Mülûk-i Acem'],'تاریخ ملوک عجم',['Ajam şohlari tarixi','History of the Kings of Persia','История царей Аджама','Acem Hükümdarları Tarihi'],'1485–1491',[1485,1491],'s',16,{dynasty:4},[
 'Qadimgi Eron hukmdorlarining tört tabaqasi haqidagi tarixiy asar. Markazida adolat va uning saltanat taqdiridagi örni turadi.',
 'A history of the four dynasties of ancient Iran’s rulers. At its heart stand justice and its place in the fate of kingdoms.',
 'История четырёх династий правителей древнего Ирана. В центре — справедливость и её роль в судьбе царств.',
 'Eski İran hükümdarlarının dört tabakasını anlatan tarih. Merkezinde adalet ve onun saltanatın kaderindeki yeri vardır.'],{r808:[718,733]}),
w('mq','nasr',['Mahbubul-qulub','Mahbub al-qulub','Махбуб ал-кулуб','Mahbûbü’l-kulûb'],'محبوب القلوب',['Qalblar mahbubi','Beloved of Hearts','Возлюбленный сердец','Gönüllerin Sevgilisi'],'906 / 1500–1501',[1500,1501],'a',14,{part:3},[
 'Şoirning sönggi yirik asari. Birinçi qismi jamiyat tabaqalari, ikkinçisi axloqiy fazilatlar, uçinçisi turli foyda va tamsillarga bağişlangan. Hayot tajribasining nasriy xulosasi.',
 'The poet’s last major work: on the classes of society, on moral virtues, and a third part of counsels and parables. A lifetime’s experience summed up in prose.',
 'Последнее крупное сочинение поэта: о сословиях общества, о нравственных добродетелях и третья часть — советы и притчи. Прозаический итог жизненного опыта.',
 'Şairin son büyük eseri: toplum tabakaları, ahlakî erdemler ve üçüncü bölümde öğütler ile temsiller. Hayat tecrübesinin nesirle özeti.']),
w('mu','nasr',['Munşaot','Munshaat','Муншаат','Münşeât'],'منشآت',['Maktublar','Letters','Письма','Mektuplar'],'904 / 1498–1499',[1490,1499],'s',14,{letter:103},[
 'Turkiy tilda tuzilgan maktublar töplami. Husayn Boyqaro, şahzodalar, döst va yaqinlarga yozilgan xatlar davlat arbobi va insonning jonli ovozini saqlagan. Sana — yakuniy tahrir.',
 'A collection of letters in Turki to Husayn Bayqara, princes, friends and kin, preserving the living voice of a statesman and a man. The date is that of the final revision.',
 'Сборник писем на тюрки к Хусейну Байкаре, царевичам, друзьям и близким; в них живой голос государственного деятеля и человека. Дата — окончательная редакция.',
 'Hüseyin Baykara’ya, şehzadelere, dost ve yakınlara yazılmış Türkçe mektuplar. Devlet adamının ve insanın canlı sesini korur. Tarih son düzenlemeye aittir.'],{r808:[782,802]}),
w('vq','nasr',['Vaqfiya','Vaqfiya','Вакфийа','Vakfiye'],'وقفیه',['Vaqf hujjati','Endowment Deed','Вакуфная грамота','Vakıf Belgesi'],'886 / 1481–1482',[1481,1482],'a',14,null,[
 'Ixlosiya madrasasi, Xalosiya xonaqohi va boşqa xayriya inşootlari uçun ajratilgan mulklar hujjati. Ayni paytda muallif hayoti va qaraşlarini yorituvçi adabiy yodgorlik.',
 'The deed endowing the Ikhlasiya madrasa, the Khalasiya khanaqah and other charitable foundations; also a literary monument that illuminates its author’s life and views.',
 'Грамота об имуществе, завещанном медресе Ихласийа, ханаке Халасийа и другим благотворительным учреждениям; одновременно литературный памятник, освещающий жизнь и взгляды автора.',
 'İhlâsiye medresesi, Halâsiye hankahı ve diğer hayır kurumlarına bağışlanan mülklerin belgesi; aynı zamanda müellifin hayatını ve görüşlerini aydınlatan edebî bir anıt.'],{r808:[742,749]}),
w('xm','nasr',['Xamsatul-mutahayyirin','Khamsat al-mutahayyirin','Хамсат ал-мутахаййирин','Hamsetü’l-mütehayyirîn'],'خمسة المتحیرین',['Beş hayrat','Five Wonders','Пятерица изумлённых','Hayret Edenlerin Beşlisi'],'1492–1494',[1492,1494],'r',15,null,[
 'Ustoz va döst Abdurahmon Jomiy xotirasiga bağişlangan yodnoma. Suhbatlar, özaro maktublar va hamkorlikda yaratilgan asarlar haqida guvohlik beradi.',
 'A memoir in honour of Abd al-Rahman Jami, teacher and friend. It bears witness to their conversations, letters and shared literary work.',
 'Воспоминания о наставнике и друге Абдуррахмане Джами: свидетельство об их беседах, переписке и совместных литературных трудах.',
 'Üstat ve dost Abdurrahman Câmî’nin anısına yazılmış hatırat. Sohbetlerine, mektuplarına ve ortak eserlerine tanıklık eder.'],{r808:[758,773]}),
w('hs','nasr',['Holoti Sayyid Hasan Ardaşer','Halat-i Sayyid Hasan Ardasher','Халат-и Саййид Хасан Ардашер','Hâlât-ı Seyyid Hasan Erdeşîr'],'حالات سید حسن اردشیر',null,'1490–1491',[1490,1491],'r',15,null,[
 'Şoir ota örnida körgan ustoz va döst Sayyid Hasan Ardaşer haqidagi biografik risola: ilmi, axloqi, rindlikdan faqrga ötgan yöli.',
 'A biographical essay on Sayyid Hasan Ardasher, the mentor and friend whom the poet regarded as a father: his learning, character and spiritual path.',
 'Биографический трактат о Саййиде Хасане Ардашере, наставнике и друге, которого поэт почитал как отца: его учёность, нрав и духовный путь.',
 'Şairin baba yerine koyduğu üstadı ve dostu Seyyid Hasan Erdeşîr üzerine biyografik risale: ilmi, ahlakı ve manevî yolu.'],{r808:[734,737],approx:1}),
w('hp','nasr',['Holoti Pahlavon Muhammad','Halat-i Pahlavan Muhammad','Халат-и Пахлаван Мухаммад','Hâlât-ı Pehlevân Muhammed'],'حالات پهلوان محمد',null,'899 / 1493–1494',[1493,1495],'r',15,null,[
 'Kuraşçi, musiqaşunos, şoir va tabib Pahlavon Muhammad haqidagi biografik risola. Qirq yillik döstlik xotirasi va Hirot madaniy hayotining jonli manzarasi.',
 'A biographical essay on Pahlavan Muhammad: wrestler, musician, poet and healer. A memorial to a long friendship and a living picture of cultural life in Herat.',
 'Биографический трактат о Пахлаване Мухаммаде — борце, музыканте, поэте и врачевателе. Память о долгой дружбе и живая картина культурной жизни Герата.',
 'Güreşçi, musikişinas, şair ve hekim Pehlevân Muhammed üzerine biyografik risale. Uzun bir dostluğun hatırası ve Herat kültür hayatının canlı tablosu.'],{r808:[738,741],after:1}),
];
