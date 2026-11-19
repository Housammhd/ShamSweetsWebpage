import { DeliveryOption, PaymentOption, Product } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-baklava-pistachio',
    slug: 'tradicni-pistaciova-baklava',
    name: {
      cs: 'Tradiční Baklava s pistáciemi',
      en: 'Royal Pistachio Baklava Selection',
      ar: 'بقلاوة بالفستق الحلبي الفاخر',
    },
    shortDescription: {
      cs: '40 křupavých vrstev ručně taženého filo těsta s bohatou náplní smaragdových Antep pistácií a pravým přepuštěným máslem ghí.',
      en: '40 whisper-thin layers of hand-stretched phyllo pastry overflowing with vibrant Antep pistachios and golden clarified butter.',
      ar: 'أربعون طبقة من رقائق الفيلو الهشة محشوة بأجود أنواع الفستق الحلبي الأخضر المصفى بالسمن البلدي الذهبي.',
    },
    description: {
      cs: 'Klenot orientálního cukrářství. Naše tradiční baklava se peče pomalu do zlatova, prolévá se jemným sirupem s kapkou vody z květů pomerančovníku a zasypává ručně drcenými pistáciemi. Zůstává neuvěřitelně křupavá po celé týdny.',
      en: 'The crown jewel of Levantine pastry. Slow-baked to deep amber perfection, lightly infused with orange blossom syrup, and crowned with freshly crushed green pistachios. Remains crisp and delicate for weeks.',
      ar: 'جوهرة الحلويات الشامية الملكية. نخبزها على نار هادئة حتى تكتسب لوناً ذهبياً ساحراً، وتُسقى بقطر معطر بماء زهر الليمون الطبيعي مع لمسة وفيرة من الفستق الحلبي المقرمش.',
    },
    category: 'pistachio',
    basePrice: 320, // 250g
    prices: {
      '250g': 320,
      '500g': 590,
      '1kg': 1090,
    },
    pieceCountHint: {
      '250g': '8–10',
      '500g': '18–20',
      '1kg': '38–42',
    },
    image: 'baklava_pistachio',
    stockStatus: 'in_stock',
    isFeatured: true,
    dietary: ['Halal', 'Vegetarian', 'Pistácie 1. jakost'],
    allergens: {
      cs: ['Lepek (pšenice)', 'Skořápkové plody (pistácie)', 'Mléko (máselný tuk ghí)'],
      en: ['Gluten (wheat)', 'Tree nuts (pistachios)', 'Milk (clarified butter ghee)'],
      ar: ['غلوتين (قمح)', 'مكسرات (فستق حلبي)', 'حليب ومشتقاته (سمن بلدي)'],
    },
    ingredients: {
      cs: 'Pšeničná mouka, 100% Antep pistácie (34 %), přepuštěné máslo ghí (22 %), třtinový cukr, voda, citronová šťáva, voda z pomerančových květů.',
      en: 'Wheat flour, 100% Antep pistachios (34%), clarified butter ghee (22%), cane sugar, water, lemon juice, orange blossom water.',
      ar: 'دقيق القمح الفاخر، فستق حلبي منقى 34%، سمن بقري بلدي مصفى 22%، سكر، ماء، قطرات الليمون، ماء زهر طبيعي.',
    },
    storageTip: {
      cs: 'Skladujte v suchu při pokojové teplotě (18–22 °C) v uzavřené krabičce. Nikdy nevkládejte do lednice, aby těsto neztratilo křupavost.',
      en: 'Store at room temperature (18–22°C) in an airtight box. Avoid refrigerating to maintain optimal pastry crispness.',
      ar: 'يُحفظ في مكان جاف بدرجة حرارة الغرفة (18-22 مئوية). تجنب وضعه في الثلاجة للحفاظ على قرمشة الرقائق.',
    },
  },
  {
    id: 'prod-knafeh-cheese',
    slug: 'krupave-knafeh-se-syrem',
    name: {
      cs: 'Křupavé Knafeh se sýrem a sirupem',
      en: 'Golden Cheese Knafeh with Blossom Syrup',
      ar: 'كنافة نابلسية بالجبن البلدي والقطر',
    },
    shortDescription: {
      cs: 'Čerstvě pečené tenoučké kadaif nudle s horkým táhnoucím se sýrem Akkawi, voňavým sirupem z damašské růže a pistáciemi.',
      en: 'Spun crispy kadaif pastry shreds encasing warm melted Akkawi cheese, drizzled with fragrant Damascus rose water syrup.',
      ar: 'شعيرات الكنافة المقرمشة المخبوزة بعناية والمحشوة بالجبن العكاوي الذائب، تُسقى بقطر الورد وتُزين بالفستق.',
    },
    description: {
      cs: 'Nejslavnější horký dezert Blízkého východu. Dodáváme v praktické pečicí hliníkové misce se samostatnou lahvičkou růžového sirupu a sáčkem pistácií. Před podáváním stačí 5 minut v troubě a máte zážitek jako v srdci Damašku či Bejrútu.',
      en: 'The legendary warm dessert of the Levant. Shipped chilled in an oven-ready pan with a separate bottle of rose water syrup and freshly ground pistachios. Simply warm for 5 minutes for authentic melted bliss.',
      ar: 'أشهر حلوى دافئة في بلاد الشام. نرسلها في صينية خاصة بالفرن مع عبوة القطر المنفصلة وكيس الفستق الحلبي، سخنها 5 دقائق فقط لتستمتع بمطة الجبن وقرمشة الشعيرات.',
    },
    category: 'pistachio',
    basePrice: 290, // 250g
    prices: {
      '250g': 290,
      '500g': 540,
      '1kg': 990,
    },
    pieceCountHint: {
      '250g': '2–3 porce',
      '500g': '4–6 porcí',
      '1kg': '8–10 porcí',
    },
    image: 'kunafa_cheese',
    stockStatus: 'in_stock',
    isFeatured: true,
    dietary: ['Halal', 'Vegetarian', 'Čerstvý sýr'],
    allergens: {
      cs: ['Lepek (pšenice)', 'Mléko (sýr Akkawi, ghí)', 'Skořápkové plody (pistácie)'],
      en: ['Gluten (wheat)', 'Milk (Akkawi cheese, ghee)', 'Tree nuts (pistachios)'],
      ar: ['غلوتين', 'حليب ومشتقاته (جبن عكاوي، سمن)', 'مكسرات (فستق حلبي)'],
    },
    ingredients: {
      cs: 'Kadaif těstovité nitě (pšeničná mouka, škrob), odsolený sýr Akkawi (38 %), máslo ghí, sirup z damašské růže, pistácie na posypání.',
      en: 'Kadaif pastry threads (wheat flour, starch), sweet Akkawi cheese (38%), clarified ghee butter, Damascus rose water syrup, crushed pistachios.',
      ar: 'خيوط الكنافة الطازجة، جبن عكاوي محلى 38%، سمن نقي، قطر ماء الورد الدمشقي، فستق حلبي مفروم للتزيين.',
    },
    storageTip: {
      cs: 'Uchovávejte v chladu (2–6 °C). Před konzumací ohřejte v troubě na 180 °C po dobu 5–7 minut a ihned polijte přiloženým sirupem.',
      en: 'Store refrigerated (2–6°C). Before enjoying, bake at 180°C for 5–7 minutes until cheese is melty, then pour over syrup.',
      ar: 'يُحفظ في الثلاجة (2-6 مئوية). قبل التقديم سخن بالفرن على حرارة 180 مئوية لمدة 5 دقائق ثم اسكب القطر مباشرة.',
    },
  },
  {
    id: 'prod-maamoul-dates-walnuts',
    slug: 'maamoul-s-datlemi-a-orechy',
    name: {
      cs: 'Maamoul s datlemi a ořechy',
      en: 'Artisanal Date & Walnut Ma\'amoul',
      ar: 'معمول فاخر بالتمر والجوز البلدي',
    },
    shortDescription: {
      cs: 'Křehké krupicové pečivo tvarované v dřevěných formách, plněné výběrovými datlemi Medjool a kardamomem.',
      en: 'Traditional semolina shortbread molded in hand-carved olive wood, filled with rich Medjool dates, walnuts, and cardamom.',
      ar: 'أقراص المعمول الهشة بالسميد الفاخر المنقوشة يدوياً بقوالب الخشب، محشوة بعجوة التمر الفاخر والجوز مع عبق الهيل.',
    },
    description: {
      cs: 'Sváteční arabské pečivo, které se v levantských rodinách peče na oslavy Eid i Velikonoce. Jemné semolinové těsto se rozplývá na jazyku a odhaluje šťavnatou náplň z datlí Medjool, sekaných vlašských ořechů a špetky voňavého kardamomu.',
      en: 'Celebrated festival cookies baked for centuries across Syria and Lebanon. Made with delicate semolina that melts in your mouth to reveal a fragrant center of Medjool dates, walnuts, and a whisper of cardamom.',
      ar: 'حلوى الأعياد الشامية الخالدة. عجينة سميد ناعمة تذوب في الفم، تحتضن حشوة غنية من التمر الفاخر مع الجوز ورشة هيل عطرة.',
    },
    category: 'nut_free', // Also popular with date version, but we list it versatile
    basePrice: 260, // 250g
    prices: {
      '250g': 260,
      '500g': 480,
      '1kg': 890,
    },
    pieceCountHint: {
      '250g': '7–8',
      '500g': '14–16',
      '1kg': '30–32',
    },
    image: 'maamoul_dates',
    stockStatus: 'in_stock',
    isFeatured: true,
    dietary: ['Halal', 'Vegetarian', 'Tradiční recept'],
    allergens: {
      cs: ['Lepek (pšeničná krupice)', 'Skořápkové plody (vlašské ořechy)', 'Mléko (máslo)'],
      en: ['Gluten (semolina)', 'Tree nuts (walnuts)', 'Milk (butter)'],
      ar: ['غلوتين (سميد)', 'مكسرات (جوز)', 'مشتقات الحليب'],
    },
    ingredients: {
      cs: 'Krupice z tvrdé pšenice (semolina), datlová pasta Medjool (40 %), vlašské ořechy (12 %), přepuštěné máslo ghí, růžová voda, kardamom, mahlab.',
      en: 'Durum wheat semolina, Medjool date paste (40%), walnuts (12%), clarified butter ghee, rose water, ground cardamom, aromatic mahlab.',
      ar: 'سميد فرخة فاخر، عجوة تمر طبيعي 40%، جوز مفروم 12%، سمن بلدي مصفى، ماء ورد، هيل، محلب أصيل.',
    },
    storageTip: {
      cs: 'Uchovávejte v suchu a temnu při pokojové teplotě. Vydrží čerstvé a měkké až 4 týdny.',
      en: 'Keep in a cool, dry pantry at room temperature. Stays soft and fragrant for up to 4 weeks.',
      ar: 'يُحفظ في علبة محكمة الإغلاق بدرجة حرارة الغرفة، يحتفظ بطراوته وطعمه الرائع لمدة 4 أسابيع.',
    },
  },
  {
    id: 'prod-halawet-el-jibn',
    slug: 'halawet-el-jibn-ashta',
    name: {
      cs: 'Halawet El Jibn s krémem Ashta',
      en: 'Halawet El Jibn Sweet Cheese Rolls',
      ar: 'حلاوة الجبن الحمصية بالقشطة البلدية',
    },
    shortDescription: {
      cs: 'Hedvábné rolky ze sladkého sýrového těsta plněné čerstvým krémem ashta, s kapkami sirupu z růží a pistáciovým prachem.',
      en: 'Silky sweet cheese and semolina wraps filled with fresh clotted ashta cream, rose blossom jam, and crushed emerald pistachios.',
      ar: 'لفائف الجبن الحلو المطهوة بالسميد المحشوة بالقشطة البلدية الطازجة، مع زهر الليمون ومربى الورد والفستق.',
    },
    description: {
      cs: 'Legendární delikatesa ze syrského města Homs. Jemné, lehce elastické těsto ze sýra a krupice je rolováno s bohatým domácím mléčným krémem ashta. Výjimečně svěží, krémová a lehká chuť.',
      en: 'A legendary Syrian delicacy originating from Homs. Tender, delicate dough made of fresh cheese and semolina wrapped around a thick core of homemade clotted cream ashta. Light, refreshing, and exquisitely floral.',
      ar: 'حلوى حمص العريقة ودرة موائد الشام. عجينة طرية مخملية مصنوعة من الجبن والسميد تلف قشطة الحليب الطازجة، وتُزين ببتلات الورد الجوري والفستق الأخضر.',
    },
    category: 'pistachio',
    basePrice: 340, // 250g
    prices: {
      '250g': 340,
      '500g': 620,
      '1kg': 1150,
    },
    pieceCountHint: {
      '250g': '6–8',
      '500g': '14–16',
      '1kg': '28–32',
    },
    image: 'halawet_jibn',
    stockStatus: 'in_stock',
    isFeatured: true,
    dietary: ['Halal', 'Vegetarian', 'Chlazená specialita'],
    allergens: {
      cs: ['Mléko (sýr Mozzarella/Akkawi, mléčný krém ashta)', 'Lepek (pšeničná krupice)', 'Skořápkové plody (pistácie)'],
      en: ['Milk (fresh cheese, clotted milk cream ashta)', 'Gluten (semolina)', 'Tree nuts (pistachios)'],
      ar: ['حليب ومشتقاته (جبن، قشطة بلدي)', 'غلوتين (سميد)', 'مكسرات (فستق حلبي)'],
    },
    ingredients: {
      cs: 'Mléčný krém ashta (45 %), čerstvý sýr (30 %), pšeničná krupice, voda z damašských růží, květový sirup, pistácie.',
      en: 'Clotted ashta cream (45%), fresh curd cheese (30%), semolina, Damascus rose water, blossom syrup, pistachios.',
      ar: 'قشطة طازجة 45%، جبن طازج 30%، سميد ناعم، ماء ورد مقطر، ماء زهر، فستق حلبي مطحون.',
    },
    storageTip: {
      cs: 'Čerstvý chladicí produkt! Skladujte v lednici při teplotě 2–5 °C a spotřebujte do 4 dnů od doručení.',
      en: 'Fresh refrigerated specialty! Keep chilled at 2–5°C and enjoy within 4 days of delivery.',
      ar: 'منتج طازج مبرد! يجب حفظه في الثلاجة (2-5 مئوية) واستهلاكه خلال 4 أيام من تاريخ الاستلام.',
    },
  },
  {
    id: 'prod-barazek-sesame',
    slug: 'barazek-sezamove-susenky',
    name: {
      cs: 'Barazek – Sezamové sušenky s pistáciemi',
      en: 'Damascene Barazek Pistachio & Sesame Cookies',
      ar: 'برازق شامية فاخرة بالسمسم والفستق',
    },
    shortDescription: {
      cs: 'Křehké máslové sušenky: z jedné strany obalené v praženém medovém sezamu, ze spodní strany plné zelených pistácií.',
      en: 'Crisp honey-butter biscuits coated on one side with roasted golden sesame seeds and packed underneath with cracked pistachios.',
      ar: 'بسكويت دمشقي مقرمش بالزبدة البلدية، مغلف بالسمسم المحمص الممزوج بالقطر من جهة، والفستق الحلبي من الجهة الأخرى.',
    },
    description: {
      cs: 'Symbol starého Damašku. Každá sušenka Barazek nabízí neodolatelný kontrast křupavosti praženého sezamu s medem na vrchu a zemitou chutí pistácií ze spodu. Dokonalý společník k odpolední kávě nebo čaji s kardamomem.',
      en: 'The beloved pride of Damascus old souks. Each Barazek cookie delivers a crisp crunch, pairing roasted honeyed sesame seeds with earthy Antep pistachios. Ideal alongside cardamon coffee or mint tea.',
      ar: 'فخر أسواق دمشق القديمة وباب توما. كل قطعة تتميز بالقرمشة الفريدة وتناغم السمسم المحمص بالعسل مع الفستق الحلبي الأخضر.',
    },
    category: 'vegan', // Some versions use vegetable oil / or we provide plant-based ghee
    basePrice: 240, // 250g
    prices: {
      '250g': 240,
      '500g': 440,
      '1kg': 790,
    },
    pieceCountHint: {
      '250g': '20–25',
      '500g': '40–50',
      '1kg': '85–95',
    },
    image: 'barazek_sesame',
    stockStatus: 'in_stock',
    isFeatured: true,
    dietary: ['Halal', 'Vegetarian', 'Křupavé'],
    allergens: {
      cs: ['Sezamová semena', 'Lepek (pšenice)', 'Skořápkové plody (pistácie)', 'Mléko'],
      en: ['Sesame seeds', 'Gluten (wheat)', 'Tree nuts (pistachios)', 'Milk'],
      ar: ['سمسم', 'غلوتين (قمح)', 'مكسرات (فستق حلبي)', 'حليب'],
    },
    ingredients: {
      cs: 'Pšeničná mouka, pražený sezam (28 %), pistácie (15 %), máslo, cukr, medový sirup, vanilka.',
      en: 'Wheat flour, roasted sesame seeds (28%), pistachios (15%), butter, sugar, honey syrup, vanilla.',
      ar: 'دقيق القمح، سمسم محمص 28%، فستق حلبي 15%، زبدة طبيعية، سكر، عسل، فانيليا.',
    },
    storageTip: {
      cs: 'Skladujte v suchu v uzavřené plechovce nebo dóze. Vydrží křupavé více než 2 měsíce.',
      en: 'Store in an airtight container at room temperature. Stays exceptionally crunchy for up to 2 months.',
      ar: 'يُحفظ في علبة معدنية محكمة الإغلاق بعيداً عن الرطوبة. تبقى مقرمشة لأكثر من شهرين.',
    },
  },
  {
    id: 'prod-royal-gift-box',
    slug: 'darkova-kazeta-royal-damascus',
    name: {
      cs: 'Dárková kazeta Royal Damascus (Velký výběr)',
      en: 'Royal Damascus Luxury Gift Box',
      ar: 'صندوق الهدايا الملكي المشكل الفاخر',
    },
    shortDescription: {
      cs: 'Exkluzivní zlatá dárková kazeta s 16 druhy mistrovského cukroví: pistáciová baklava, asawer, maamoul a kol w shkor.',
      en: 'An opulent golden presentation gift box filled with 16 masterwork varieties of baklava, pistachio bird nests, and maamoul.',
      ar: 'صندوق هدايا فاخر مذهب يحتوي على تشكيلة ملكية من 16 صنفاً من البقلاوة بالفستق، أساور الست، المعمول والمبرومة.',
    },
    description: {
      cs: 'Náš nejprestižnější dárkový výběr. Ručně baleno ve zlaté saténové kazetě s pečetí Al-Sham Sweets. Skvělý dárek pro rodinu, významné obchodní partnery nebo slavnostní chvíle.',
      en: 'Our most prestigious gift selection. Hand-packaged in an embossed gold box sealed with the artisanal Al-Sham crest. An unforgettable gift for family celebrations or corporate milestones.',
      ar: 'الهدية الأرقى لمناسباتكم الخاصة ولأحبائكم في التشيك. علبة ملكية فاخرة تحتوي على أرقى تشكيلة حلويات محشوة بالفستق الأخضر الطازج.',
    },
    category: 'gift_boxes',
    basePrice: 650, // 500g
    prices: {
      '250g': 380,
      '500g': 650,
      '1kg': 1250,
    },
    pieceCountHint: {
      '250g': '12–14',
      '500g': '24–28',
      '1kg': '50–55',
    },
    image: 'royal_box',
    stockStatus: 'in_stock',
    isFeatured: true,
    dietary: ['Halal', 'Vegetarian', 'Dárkové balení'],
    allergens: {
      cs: ['Lepek', 'Skořápkové plody (pistácie, ořechy, kešu)', 'Mléko (máslo)', 'Sezam'],
      en: ['Gluten', 'Tree nuts (pistachios, walnuts, cashews)', 'Milk', 'Sesame'],
      ar: ['غلوتين', 'مكسرات مشكلة (فستق، جوز، كاجو)', 'مشتقات حليب', 'سمسم'],
    },
    ingredients: {
      cs: 'Výběr z prémiových surovin: pšeničná mouka, pistácie Antep, vlašské ořechy, máslo ghí, sezam, pomerančová a růžová voda, třtinový cukr.',
      en: 'Curated selection of top-grade ingredients: Antep pistachios, walnuts, cashews, clarified ghee butter, sesame, rose and orange blossom water, cane sugar.',
      ar: 'مجموعة مختارة من أجود المكونات: فستق حلبي، جوز، كاجو، سمن بلدي، سمسم، ماء ورد وزهر، سكر طبيعي.',
    },
    storageTip: {
      cs: 'Skladujte v suchu při pokojové teplotě. Ideální spotřebovat do 3 týdnů pro nejlepší křupavost.',
      en: 'Store at room temperature in a dry space. Best enjoyed within 3 weeks for optimal crunch.',
      ar: 'يُحفظ في مكان جاف بدرجة حرارة الغرفة. يُفضل تناوله خلال 3 أسابيع لأفضل تجربة قرمشة.',
    },
  },
  {
    id: 'prod-asawer-pistachio-rings',
    slug: 'pistaciove-naramky-asawer',
    name: {
      cs: 'Asawer – Pistáciové náramky z filo těsta',
      en: 'Asawer – Lady\'s Pistachio Bracelets',
      ar: 'أساور الست بالفستق الحلبي الأخضر',
    },
    shortDescription: {
      cs: 'Křupavá prstýnková hnízdečka z jemného filo těsta přetékající celými smaragdovými pistáciemi.',
      en: 'Delicate ringlets of crisp crinkled phyllo pastry heaped with whole green Antep pistachios and light blossom syrup.',
      ar: 'حلقات مقرمشة دائرية من رقائق الفيلو الهشة محشوة بقلب غني من حبات الفستق الحلبي الأخضر الكاملة.',
    },
    description: {
      cs: 'Lehká a neobyčejně křupavá varianta baklavy. Každý kousek je ručně tvarován do podoby prstýnku („náramku“) a štědře naplněn celými zelenými pistáciemi.',
      en: 'An airy, deeply crunchy interpretation of Levantine phyllo craft. Hand-pleated into ringlets and generously crowned with whole roasted Antep pistachios.',
      ar: 'إحدى ألطف قطع البقلاوة الشامية وأكثرها قرمشة. تُلف الرقائق كالأساور الذهبية وتُملأ بحبات الفستق الفاخرة.',
    },
    category: 'pistachio',
    basePrice: 310, // 250g
    prices: {
      '250g': 310,
      '500g': 580,
      '1kg': 1050,
    },
    pieceCountHint: {
      '250g': '8–10',
      '500g': '18–20',
      '1kg': '38–40',
    },
    image: 'asawer_pistachio',
    stockStatus: 'in_stock',
    isFeatured: false,
    dietary: ['Halal', 'Vegetarian', 'Extra pistácie'],
    allergens: {
      cs: ['Lepek (pšenice)', 'Skořápkové plody (pistácie)', 'Mléko (máslo)'],
      en: ['Gluten (wheat)', 'Tree nuts (pistachios)', 'Milk (butter)'],
      ar: ['غلوتين', 'مكسرات (فستق حلبي)', 'حليب'],
    },
    ingredients: {
      cs: 'Pšeničná mouka, pistácie (36 %), máslo ghí, sirup, voda z květů pomeranče.',
      en: 'Wheat flour, whole pistachios (36%), clarified ghee butter, syrup, orange blossom water.',
      ar: 'دقيق القمح، فستق حلبي أخضر كامل 36%، سمن بلدي مصفى، قطر، ماء زهر طبيعي.',
    },
    storageTip: {
      cs: 'Skladujte v suchu při pokojové teplotě. Zůstává křupavé po celé týdny.',
      en: 'Store at room temperature in a dry spot. Retains full flakiness for weeks.',
      ar: 'يُحفظ بدرجة حرارة الغرفة في مكان جاف.',
    },
  },
  {
    id: 'prod-namoura-basbousa',
    slug: 'namoura-krupicovy-kolac',
    name: {
      cs: 'Namoura – Krupicový koláč s mandlemi',
      en: 'Namoura – Semolina Almond Honey Cake',
      ar: 'نمورة شامية أصيلة باللوز والقطر',
    },
    shortDescription: {
      cs: 'Vlhký zlatavý krupicový řez s tahini, jogurtem, celou praženou mandlí a růžovým sirupem.',
      en: 'Moist golden semolina cake baked with tahini and yoghurt, topped with roasted whole almonds and citrus blossom syrup.',
      ar: 'حلوى السميد الشامية الشهية المخبوزة بالطحينة والزبادي، المزينة بحبات اللوز المحمص والمشبعة بالقطر المعطر.',
    },
    description: {
      cs: 'Tradiční semolinový dezert s jemnou zrnitou strukturou a bohatou chutí sezamového tahini. Příjemně sladký a vláčný, perfektní pro chvíle pohody.',
      en: 'A beloved Levantine staple with a comforting, moist texture infused with sesame tahini and golden syrup. Crowned with crisp blanched almonds.',
      ar: 'حلوى منزلية دافئة محبوبة في كل بيت شامي، تتكامل فيها حلاوة القطر مع نكهة الطحينة وقرمشة اللوز البلدي.',
    },
    category: 'nut_free', // Almond only / safe for peanut-allergic customers
    basePrice: 220, // 250g
    prices: {
      '250g': 220,
      '500g': 410,
      '1kg': 750,
    },
    pieceCountHint: {
      '250g': '6–8',
      '500g': '12–14',
      '1kg': '24–28',
    },
    image: 'namoura_cake',
    stockStatus: 'in_stock',
    isFeatured: false,
    dietary: ['Halal', 'Vegetarian', 'Vláčné'],
    allergens: {
      cs: ['Lepek (krupice)', 'Mléko (jogurt, máslo)', 'Sezam (tahini)', 'Skořápkové plody (mandle)'],
      en: ['Gluten (semolina)', 'Milk (yoghurt, butter)', 'Sesame (tahini)', 'Tree nuts (almonds)'],
      ar: ['غلوتين', 'حليب ومشتقاته', 'سمسم (طحينة)', 'مكسرات (لوز)'],
    },
    ingredients: {
      cs: 'Hrubá pšeničná krupice, třtinový cukr, máslo, jogurt, sezamová pasta tahini, loupané mandle, sirup z květů.',
      en: 'Coarse wheat semolina, sugar, butter, yoghurt, sesame tahini, blanched almonds, citrus blossom syrup.',
      ar: 'سميد خشن، سكر، سمن، زبادي، طحينة سمسم، لوز مقشر، قطر زهر.',
    },
    storageTip: {
      cs: 'Uchovávejte v chladu nebo při pokojové teplotě. Spotřebujte do 10 dnů.',
      en: 'Keep cool or at room temperature in a sealed container. Enjoy within 10 days.',
      ar: 'يُحفظ في مكان بارد أو بدرجة حرارة الغرفة ويُستهلك خلال 10 أيام.',
    },
  },
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: 'zasilkovna',
    name: {
      cs: 'Zásilkovna / Packeta (Výdejní místa & Z-BOXy)',
      en: 'Packeta / Zásilkovna (Pick-up Points & Z-BOX)',
      ar: 'نقاط استلام زاسيلكوفنا وزد-بوكس (Zásilkovna / Z-BOX)',
    },
    description: {
      cs: 'Vyzvednutí na více než 9 000 výdejních místech a samoobslužných boxech po celé ČR.',
      en: 'Pick up at over 9,000 local stores and automated Z-BOXes across the Czech Republic.',
      ar: 'استلام مريح من أكثر من 9,000 نقطة وصندوق آلي في جميع المدن التشيكية.',
    },
    price: 79,
    freeAboveThreshold: true,
    transitTime: {
      cs: '1–2 pracovní dny (termo-obal)',
      en: '1–2 business days (thermal packaging)',
      ar: '1-2 أيام عمل (تغليف حراري محكم)',
    },
  },
  {
    id: 'dpd',
    name: {
      cs: 'DPD Kurýr (Doručení přímo domů / do práce)',
      en: 'DPD Courier (Direct Doorstep Delivery)',
      ar: 'مندوب دي بي دي حتى باب المنزل (DPD Courier)',
    },
    description: {
      cs: 'Doručení kurýrem přímo na vaši adresu s SMS avízem a časovým oknem 1 hodina.',
      en: 'Fast doorstep courier delivery with SMS tracking and 1-hour delivery window.',
      ar: 'توصيل مباشر لعنوانك مع إشعار بالرسائل النصية وتتبع دقيق لموعد الوصول.',
    },
    price: 119,
    freeAboveThreshold: true,
    transitTime: {
      cs: 'Následující pracovní den',
      en: 'Next business day',
      ar: 'يوم العمل التالي مباشرة',
    },
  },
  {
    id: 'pickup_prague',
    name: {
      cs: 'Osobní odběr Praha (Vinohrady, Korunní 48)',
      en: 'Personal Pick-up Prague (Vinohrady, Korunní 48)',
      ar: 'استلام شخصي مباشر في براغ (Vinohrady, Korunní 48)',
    },
    description: {
      cs: 'ZDARMA na naší pražské řemeslné pobočce (Po–So 10:00–19:00).',
      en: 'FREE at our Prague flagship artisanal boutique (Mon–Sat 10:00–19:00).',
      ar: 'مجاناً من فرعنا في براغ (من الاثنين للسبت 10:00 صباحاً حتى 7:00 مساءً).',
    },
    price: 0,
    freeAboveThreshold: false,
    transitTime: {
      cs: 'K vyzvednutí již dnes od 14:00',
      en: 'Ready for pickup today from 14:00',
      ar: 'جاهز للاستلام اليوم ابتداءً من الساعة 2:00 ظهراً',
    },
  },
  {
    id: 'pickup_brno',
    name: {
      cs: 'Osobní odběr Brno (Střed, Jakubské nám. 4)',
      en: 'Personal Pick-up Brno (Center, Jakubské nám. 4)',
      ar: 'استلام شخصي مباشر في برنو (Střed, Jakubské nám. 4)',
    },
    description: {
      cs: 'ZDARMA na naší brněnské výdejně (Po–Pá 11:00–18:30).',
      en: 'FREE at our central Brno boutique (Mon–Fri 11:00–18:30).',
      ar: 'مجاناً من نقطة الاستلام وسط مدينة برنو (الاثنين-الجمعة 11:00 إلى 18:30).',
    },
    price: 0,
    freeAboveThreshold: false,
    transitTime: {
      cs: 'K vyzvednutí zítra od 12:00',
      en: 'Ready for pickup tomorrow from 12:00',
      ar: 'جاهز للاستلام غداً ابتداءً من الساعة 12:00 ظهراً',
    },
  },
];

export const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    id: 'card',
    name: {
      cs: 'Platba kartou online (Apple Pay, Google Pay, Visa, MC)',
      en: 'Credit / Debit Card Online (Apple Pay, Google Pay, Visa, MC)',
      ar: 'بطاقة الدفع الإلكتروني (فيزا، ماستركارد، أبل باي، غوغل باي)',
    },
    description: {
      cs: 'Okamžitá a bezpečná platba kartou přes platební bránu (0 Kč poplatek).',
      en: 'Instant, secure checkout via encrypted card gateway (0 CZK fee).',
      ar: 'دفع فوري وآمن ومشفر عبر بوابة الدفع الإلكترونية (بدون رسوم إضافية).',
    },
    fee: 0,
  },
  {
    id: 'cod',
    name: {
      cs: 'Dobírka (Platba při převzetí kurýrovi nebo na výdejním místě)',
      en: 'Cash on Delivery / COD (Pay upon physical receipt)',
      ar: 'الدفع عند الاستلام (نقداً أو بالبطاقة لمندوب التوصيل)',
    },
    description: {
      cs: 'Zaplatíte hotově nebo kartou až při fyzickém převzetí zásilky (+39 Kč).',
      en: 'Pay with cash or card directly when receiving your package (+39 CZK).',
      ar: 'ادفع نقداً أو ببطاقتك عند وصول الشحنة واستلامها بيدك (+39 كرونة).',
    },
    fee: 39,
  },
  {
    id: 'bank_qr',
    name: {
      cs: 'Rychlý bankovní převod (Česká QR platba)',
      en: 'Fast Czech Bank Wire (Instant QR Payment)',
      ar: 'تحويل بنكي فوري عبر رمز الاستجابة (QR Platba)',
    },
    description: {
      cs: 'Zobrazíme vám QR kód pro okamžité načtení v bankovní aplikaci (0 Kč poplatek).',
      en: 'Instant QR code generated for any Czech banking mobile app (0 CZK fee).',
      ar: 'رمز QR فوري لمسحه مباشرة من تطبيقك البنكي لإتمام التحويل بثوانٍ.',
    },
    fee: 0,
  },
];

export const FREE_SHIPPING_THRESHOLD = 1200; // in CZK
export const CZK_TO_EUR_RATE = 0.040; // 1 CZK ~ 0.040 EUR (25 CZK per 1 EUR)
