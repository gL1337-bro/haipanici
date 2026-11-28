export interface Dish {
  id: string;
  title: { ro: string; ru: string };
  category: 'burgers' | 'grill' | 'starters' | 'sauces' | 'drinks';
  badge?: 'hit' | 'chefsChoice' | 'spicy';
  isSignature?: boolean;
  image: string;
  description: { ro: string; ru: string };
  weight: number;
  unit?: string;
  price: number;
  ingredients: { ro: string[]; ru: string[] };
  allergens: { ro: string[]; ru: string[] };
  calories: string;
  pairing: { ro: string; ru: string };
}

export const dishes: Dish[] = [
  {
    id: 'truffle-smash-burger',
    title: {
      ro: 'Truffle Smash Burger',
      ru: 'Truffle Smash Burger',
    },
    category: 'burgers',
    badge: 'hit',
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Chiftea dublă de vită Black Angus zdrobită pe plită, brânză Cheddar maturată, maioneză de casă cu trufe negre și ceapă caramelizată.',
      ru: 'Двойная котлета из говядины Black Angus, выдержанный чеддер, домашний майонез с черным трюфелем и карамелизованный лук.',
    },
    weight: 380,
    price: 185,
    ingredients: {
      ro: ['Vită Black Angus Prime', 'Chiflă artizanală cu unt', 'Cheddar maturat 12 luni', 'Salsa de trufe negre', 'Ceapă confiată în vin roșu'],
      ru: ['Говядина Black Angus Prime', 'Крафтовая булочка на бриоши', 'Выдержанный чеддер 12 мес.', 'Сальса из черного трюфеля', 'Конфи из лука на красном вине'],
    },
    allergens: {
      ro: ['Gluten', 'Lactoză', 'Ouă'],
      ru: ['Глютен', 'Лактоза', 'Яйца'],
    },
    calories: '680 kcal / 100g',
    pairing: {
      ro: 'Craft Stout cu note de ciocolată sau Smoked Old Fashioned.',
      ru: 'Крафтовый стаут с нотами шоколада или Smoked Old Fashioned.',
    },
  },
  {
    id: 'bbq-pork-ribs',
    title: {
      ro: 'BBQ Pork Ribs #Haipanici',
      ru: 'Ребрышки свиные BBQ #Haipanici',
    },
    category: 'grill',
    badge: 'chefsChoice',
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Coaste de porc fragede afumate la rece timp de 6 ore și glazurate cu sos BBQ pe bază de bourbon și miere polifloră.',
      ru: 'Нежные свиные ребрышки 6-часового холодного копчения в глазури BBQ на основе бурбона и дикого меда.',
    },
    weight: 550,
    price: 245,
    ingredients: {
      ro: ['Coaste de porc selecționate', 'Glazură BBQ cu Bourbon', 'Condimente afumate Texas Dry Rub', 'Miere de tei', 'Castraveți murați de casă'],
      ru: ['Отборные свиные ребра', 'Глазурь BBQ с бурбоном', 'Копченый сухой маринад Texas Dry Rub', 'Липовый мед', 'Домашние маринованные огурчики'],
    },
    allergens: {
      ro: ['Muștar', 'Țelină'],
      ru: ['Горчица', 'Сельдерей'],
    },
    calories: '540 kcal / 100g',
    pairing: {
      ro: 'Berea IPA artizanală nepasteurizată.',
      ru: 'Крафтовый непастеризованный эль IPA.',
    },
  },
  {
    id: 'prime-ribeye-steak',
    title: {
      ro: 'Prime Ribeye Steak',
      ru: 'Стейк Рибай Prime',
    },
    category: 'grill',
    badge: 'chefsChoice',
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Antrecot de vită marinat în ierburi aromatice, gătit la cărbuni de stejar în cuptorul Josper. Se servește cu unt aromatizat.',
      ru: 'Говяжий антрекот с маринованными травяными специями, приготовленный на дубовых углях в печи Josper. Подается с пряным маслом.',
    },
    weight: 350,
    price: 390,
    ingredients: {
      ro: ['Vită Black Angus maturație uscată 28 zile', 'Rozmarin proaspăt', 'Usturoi copt', 'Fulgii de sare Maldon', 'Unt cu trufe'],
      ru: ['Говядина Black Angus 28 дней сухого созревания', 'Свежий розмарин', 'Печеный чеснок', 'Хлопья соли Maldon', 'Трюфельное масло'],
    },
    allergens: {
      ro: ['Lactoză'],
      ru: ['Лактоза'],
    },
    calories: '420 kcal / 100g',
    pairing: {
      ro: 'Vin roșu Cabernet Sauvignon maturat în baric.',
      ru: 'Выдержанное выдержанное красное вино Каберне Совиньон.',
    },
  },
  {
    id: 'crispy-camembert',
    title: {
      ro: 'Crispy Camembert cu Chutney de Vișine',
      ru: 'Хрустящий Камамбер с вишневым чатни',
    },
    category: 'starters',
    badge: 'hit',
    isSignature: true,
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Brânză Camembert prăjită în pesmet panko crocant, servită fierbinte cu chutney picant de vișine și nucă prăjită.',
      ru: 'Сыр Камамбер в хрустящей панировке панко, подается горячим с пикантным вишневым чатни и обжаренным грецким орехом.',
    },
    weight: 220,
    price: 145,
    ingredients: {
      ro: ['Brânză Camembert premium', 'Pesmet Panko', 'Vișine fermentate', 'Ardei iute roz', 'Nucă prăjită'],
      ru: ['Премиальный сыр Камамбер', 'Панировка Панко', 'Ферментированная вишня', 'Розовый перец', 'Жареный грецкий орех'],
    },
    allergens: {
      ro: ['Lactoză', 'Gluten', 'Fructe cu coajă lemnoasă'],
      ru: ['Лактоза', 'Глютен', 'Орехи'],
    },
    calories: '390 kcal / 100g',
    pairing: {
      ro: 'Prosecco Brut sau Cidru artizanal uscat.',
      ru: 'Prosecco Brut или сухой крафтовый сидр.',
    },
  },
  {
    id: 'black-angus-smash',
    title: {
      ro: 'Black Angus Double Bacon Burger',
      ru: 'Бургер Black Angus Double Bacon',
    },
    category: 'burgers',
    badge: 'spicy',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Două pârjoale din vită premium, bacon crocant afumat cu lemn de prun, sos chipotle afumat și brânză Pepper Jack.',
      ru: 'Две котлеты из премиальной говядины, хрустящий бекон копчения на сливовом дереве, соус чипотле и сыр Pepper Jack.',
    },
    weight: 420,
    price: 195,
    ingredients: {
      ro: ['Vită Angus', 'Bacon afumat', 'Pepper Jack cheese', 'Sos Chipotle', 'Castraveți murați'],
      ru: ['Говядина Angus', 'Копченый бекон', 'Сыр Pepper Jack', 'Соус Чипотле', 'Маринованные огурцы'],
    },
    allergens: {
      ro: ['Gluten', 'Lactoză'],
      ru: ['Глютен', 'Лактоза'],
    },
    calories: '710 kcal / 100g',
    pairing: {
      ro: 'Craft Pale Ale usor amărui.',
      ru: 'Крафтовый Пейл Эл с мягкой горчинкой.',
    },
  },
  {
    id: 'pulled-pork-burger',
    title: {
      ro: 'Smoked Pulled Pork Burger',
      ru: 'Смоук Бургер с рваной свининой',
    },
    category: 'burgers',
    image: 'https://images.unsplash.com/photo-1625813506062-0aeb1d7a094b?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Carne de porc fragedă gătită slow-cook 12 ore, salată Coleslaw cu sos de muștar Dijon și inele de ceapă crocante.',
      ru: 'Нежная свинина 12-часового медленного томления, салат Коулслоу с дижонской горчицей и хрустящие луковые кольца.',
    },
    weight: 390,
    price: 165,
    ingredients: {
      ro: ['Spată de porc confiată', 'Salată Coleslaw', 'Muștar Dijon', 'Inele ceapă crispy', 'Sos dulce-afumat'],
      ru: ['Томленая свиная лопатка', 'Салат Коулслоу', 'Дижонская горчица', 'Хрустящий лук', 'Сладко-дымный соус'],
    },
    allergens: {
      ro: ['Gluten', 'Muștar', 'Ouă'],
      ru: ['Глютен', 'Горчица', 'Яйца'],
    },
    calories: '620 kcal / 100g',
    pairing: {
      ro: 'Limonadă de casă cu ghimbir.',
      ru: 'Домашний имбирный лимонад.',
    },
  },
  {
    id: 'tomahawk-steak',
    title: {
      ro: 'Tomahawk Ribeye (per 100g)',
      ru: 'Стейк Томагавк (за 100г)',
    },
    category: 'grill',
    badge: 'chefsChoice',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Piesa supremă de vită cu os lung, maturare uscată de 45 de zile, gătită la perfecțiune pe jar de stejar.',
      ru: 'Королевский стейк на длинном ребре, 45 дней сухого вызревания, приготовлен на дубовых углях.',
    },
    weight: 800,
    price: 160,
    ingredients: {
      ro: ['Ribeye pe os maturat 45 zile', 'Usturoi copt', 'Ierburi provensale', 'Sare afumată'],
      ru: ['Рибай на кости 45 дней выдержки', 'Печеный чеснок', 'Прованские травы', 'Копченая соль'],
    },
    allergens: {
      ro: [],
      ru: [],
    },
    calories: '450 kcal / 100g',
    pairing: {
      ro: 'Vin roșu robust Saperavi sau Fetească Neagră.',
      ru: 'Насыщенное красное вино Саперави или Фетяска Нягрэ.',
    },
  },
  {
    id: 'tartar-beef',
    title: {
      ro: 'Tartar de Vită pe Pâine Prăjită',
      ru: 'Тартар из говядины на подпеченном бриоше',
    },
    category: 'starters',
    badge: 'hit',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Tăiat mărunt la cuțit din mușchi de vită, capere, eșalotă, gălbenuș de ou confiat și pâine brioșă prăjită pe grătar.',
      ru: 'Рубленая вырезка из премиальной говядины, каперсы, шалот, конкассе из яйца и румяный бриошь на гриле.',
    },
    weight: 200,
    price: 175,
    ingredients: {
      ro: ['Mușchiuleț vită Prime', 'Capere franțuzești', 'Gălbenuș de ou de prepeliță', 'Sos Worcestershire', 'Pâine Brioșă'],
      ru: ['Вырезка говядины Prime', 'Французские каперсы', 'Желток перепелиного яйца', 'Соус Ворчестер', 'Хлеб Бриошь'],
    },
    allergens: {
      ro: ['Ouă', 'Gluten', 'Pește (sos Worcestershire)'],
      ru: ['Яйца', 'Глютен', 'Рыба (соус Ворчестер)'],
    },
    calories: '310 kcal / 100g',
    pairing: {
      ro: 'Chardonnay baric sau Cocktail Negroni.',
      ru: 'Шардоне из дубовой бочки или коктейль Негрони.',
    },
  },
  {
    id: 'jalapeno-poppers',
    title: {
      ro: 'Jalapeño Poppers cu Bacon',
      ru: 'Халапеньо Попперс с беконом',
    },
    category: 'starters',
    badge: 'spicy',
    image: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Ardei jalapeño proaspeți umpluți cu cremă de brânză și cheddar, înveliți în bacon rumenit.',
      ru: 'Свежие перцы халапеньо, фаршированные сливочным сыром и чеддером, обернутые в золотистый бекон.',
    },
    weight: 240,
    price: 135,
    ingredients: {
      ro: ['Ardei Jalapeño', 'Cremă de brânză fine', 'Cheddar maturat', 'Bacon afumat'],
      ru: ['Перцы Халапеньо', 'Сливочный сыр', 'Выдержанный чеддер', 'Копченый бекон'],
    },
    allergens: {
      ro: ['Lactoză'],
      ru: ['Лактоза'],
    },
    calories: '380 kcal / 100g',
    pairing: {
      ro: 'Berea Blondă Pilsner foarte rece.',
      ru: 'Ледяной светлый пилснер.',
    },
  },
  {
    id: 'dippers-truffle-fries',
    title: {
      ro: 'Cartofi Dippers cu Trufe & Parmezan',
      ru: 'Картофель Dippers с трюфелем и пармезаном',
    },
    category: 'starters',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Cartofi aurii crocanți stropiți cu ulei de trufe albe, presărați generos cu Parmigiano Reggiano și pătrunjel proaspăt.',
      ru: 'Золотистый хрустящий картофель, сбрызнутый маслом белого трюфеля, щедро усыпанный пармезаном и свежей петрушкой.',
    },
    weight: 250,
    price: 95,
    ingredients: {
      ro: ['Cartofi naturali', 'Ulei de trufe albe', 'Parmigiano Reggiano 24 luni', 'Verdeață proaspătă'],
      ru: ['Натуральный картофель', 'Масло белого трюфеля', 'Пармезан 24 месяца', 'Свежая зелень'],
    },
    allergens: {
      ro: ['Lactoză'],
      ru: ['Лактоза'],
    },
    calories: '320 kcal / 100g',
    pairing: {
      ro: 'Berea IPA sau Cider.',
      ru: 'IPA или сидр.',
    },
  },
  {
    id: 'truffle-garlic-sauce',
    title: {
      ro: 'Sos Trufe & Usturoi Copt',
      ru: 'Соус Трюфель & Печеный Чеснок',
    },
    category: 'sauces',
    image: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Sos fin cremos preparat din usturoi caramelizat la cuptor, pastă de trufe negre și gălbenuș proaspăt.',
      ru: 'Нежный кремовый соус из печеного карамелизованного чеснока, пасты черного трюфеля и отборных желтков.',
    },
    weight: 50,
    price: 35,
    ingredients: {
      ro: ['Usturoi copt', 'Pasta trufe negre', 'Maioneză de casă', 'Suc de lămâie'],
      ru: ['Печеный чеснок', 'Паста черного трюфеля', 'Домашний майонез', 'Лимонный сок'],
    },
    allergens: {
      ro: ['Ouă'],
      ru: ['Яйца'],
    },
    calories: '450 kcal / 100g',
    pairing: {
      ro: 'Perfect pentru burgeri și cartofi.',
      ru: 'Идеально к бургерам и картофелю.',
    },
  },
  {
    id: 'smoked-chipotle-sauce',
    title: {
      ro: 'Sos Smoked Chipotle BBQ',
      ru: 'Соус Копченый Чипотле BBQ',
    },
    category: 'sauces',
    badge: 'spicy',
    image: 'https://images.unsplash.com/photo-1590779033100-9f60a05a013d?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Sos picant afumat cu ardei Chipotle fermentați și melasă de trestie de zahăr.',
      ru: 'Острый соус с дымком из ферментированных перцев чипотле и тростниковой патоки.',
    },
    weight: 50,
    price: 30,
    ingredients: {
      ro: ['Ardei chipotle afumat', 'Roșii coapte', 'Miere', 'Oțet de mere'],
      ru: ['Копченый перец чипотле', 'Печеные томаты', 'Мед', 'Яблочный уксус'],
    },
    allergens: {
      ro: [],
      ru: [],
    },
    calories: '180 kcal / 100g',
    pairing: {
      ro: 'Excelent pentru friptură și fripturi la grătar.',
      ru: 'Отлично подходит к ребрам и стейкам.',
    },
  },
  {
    id: 'bourbon-craft-lemonade',
    title: {
      ro: 'Craft Bourbon Lemonade (Non-Alk)',
      ru: 'Крафтовый Бурбонный Лимонад (б/а)',
    },
    category: 'drinks',
    badge: 'hit',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Limonadă de casă infuzată cu stejar afumat, vanilie de Madagascar, lămâie stoarsă pe loc și apă minerală.',
      ru: 'Домашний лимонад с инфузией обожженного дуба, мадагаскарской ванилью, свежим лимоном и минеральной водой.',
    },
    weight: 400,
    unit: 'ml',
    price: 65,
    ingredients: {
      ro: ['Suc proaspăt de lămâie', 'Sirop de vanilie & stejar', 'Mentă proaspătă', 'Gheață'],
      ru: ['Свежевыжатый лимонный сок', 'Дубово-ванильный сироп', 'Свежая мята', 'Лёд'],
    },
    allergens: {
      ro: [],
      ru: [],
    },
    calories: '120 kcal / 100ml',
    pairing: {
      ro: 'Acompaniază impecabil orice burger smash.',
      ru: 'Идеально освежает при любом бургере.',
    },
  },
  {
    id: 'smoked-old-fashioned',
    title: {
      ro: 'Smoked Old Fashioned Cocktail',
      ru: 'Коктейль Smoked Old Fashioned',
    },
    category: 'drinks',
    badge: 'chefsChoice',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop',
    description: {
      ro: 'Bourbon premium, bitter de ciocolată, zahăr brun infuzat și fum de cireș presat în pahar sub clopot de sticlă.',
      ru: 'Премиальный бурбон, шоколадный биттер, тростниковый сахар и вишневый дым под стеклянным клошем.',
    },
    weight: 150,
    unit: 'ml',
    price: 150,
    ingredients: {
      ro: ['Kentucky Bourbon 6 ani', 'Angostura bitter', 'Bitter ciocolată', 'Fum de cireș'],
      ru: ['Кентукки Бурбон 6 лет', 'Ангостура биттер', 'Шоколадный биттер', 'Вишневый дым'],
    },
    allergens: {
      ro: [],
      ru: [],
    },
    calories: '190 kcal / 100ml',
    pairing: {
      ro: 'Se potrivește perfect cu Prime Ribeye Steak.',
      ru: 'Великолепное дополнение к стейку Рибай.',
    },
  },
];
