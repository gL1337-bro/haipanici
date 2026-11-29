export type Language = 'ro' | 'ru';

export interface Translations {
  nav: {
    home: string;
    menu: string;
    concept: string;
    contacts: string;
    seeMenu: string;
  };
  hero: {
    tagline: string;
    headline: string;
    subtitle: string;
    seeMenu: string;
    bookTable: string;
    badgeText: string;
  };
  signature: {
    title: string;
    subtitle: string;
    viewAll: string;
    quickView: string;
  };
  philosophy: {
    title: string;
    item1Title: string;
    item1Desc: string;
    item2Title: string;
    item2Desc: string;
    item3Title: string;
    item3Desc: string;
  };
  atmosphere: {
    title: string;
    heading: string;
    p1: string;
    p2: string;
    cta: string;
  };
  menu: {
    title: string;
    subtitle: string;
    categories: {
      all: string;
      burgers: string;
      grill: string;
      starters: string;
      sauces: string;
      drinks: string;
    };
    weightUnit: string;
    currency: string;
    ingredients: string;
    allergens: string;
    calories: string;
    chefPairing: string;
    close: string;
    searchPlaceholder: string;
    details: string;
  };
  concept: {
    title: string;
    headline: string;
    subtitle: string;
    storyTitle: string;
    storyP1: string;
    storyP2: string;
    storyP3: string;
    principlesTitle: string;
    p1Title: string;
    p1Desc: string;
    p2Title: string;
    p2Desc: string;
    p3Title: string;
    p3Desc: string;
    josperTitle: string;
    josperP1: string;
    josperP2: string;
    josperP3: string;
    quote: string;
    quoteAuthor: string;
    atmosphere: {
      title: string;
      p1: string;
      p2: string;
      feature1Label: string;
      feature1Desc: string;
      feature2Label: string;
      feature2Desc: string;
      feature3Label: string;
      feature3Desc: string;
      feature4Label: string;
      feature4Desc: string;
    };
  };
  contacts: {
    title: string;
    subtitle: string;
    addressTitle: string;
    phoneTitle: string;
    emailTitle: string;
    hoursTitle: string;
    mapPlaceholder: string;
    mapSubtext: string;
    reservationTitle: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    datePlaceholder: string;
    timePlaceholder: string;
    guestsPlaceholder: string;
    guestsCount: string;
    submitReservation: string;
    successMessageTitle: string;
    successMessageDesc: string;
  };
  footer: {
    tagline: string;
    navigation: string;
    contactUs: string;
    hours: string;
    rights: string;
  };
  badges: {
    hit: string;
    chefsChoice: string;
    spicy: string;
  };
}

export const translations: Record<Language, Translations> = {
  ro: {
    nav: {
      home: 'Acasă',
      menu: 'Meniu',
      concept: 'Concept',
      contacts: 'Contacte',
      seeMenu: 'Vezi meniul',
    },
    hero: {
      tagline: 'GASTROBAR & AUTHOR\'S KITCHEN',
      headline: 'Bucătărie de autor fără compromisuri',
      subtitle: 'Gastrobar, grill & street-food premium. Gusturi intense obținute la foc deschis, ingrediente locale maturate și rețete exclusive.',
      seeMenu: 'Vezi meniul',
      bookTable: 'Rezervă o masă',
      badgeText: 'Foc deschis & Maturare proprie',
    },
    signature: {
      title: 'Preparate Semnătură',
      subtitle: 'Selecția casei: cele mai apreciate creații din meniul nostru',
      viewAll: 'Explorează tot meniul',
      quickView: 'Previzualizare rapidă',
    },
    philosophy: {
      title: 'Filosofia Gastrobarului',
      item1Title: 'Rețete de autor',
      item1Desc: 'Combinații îndrăznețe de condimente, marinade de casă și sosuri preparate de la zero.',
      item2Title: 'Foc deschis & Josper',
      item2Desc: 'Carne pregătită la jar din lemn de stejar pentru a păstra suculența și aroma afumată autentică.',
      item3Title: 'Ingrediente maturate',
      item3Desc: 'Carne de vită Prime maturată uscat, legume proaspete de la producători locali selectați.',
    },
    atmosphere: {
      title: 'Atmosferă & Meșteșug',
      heading: 'Interior din lemn ars, iluminat cald și energie vibrantă',
      p1: 'La #Haipanici, fiecare detaliu reflectă pasiunea pentru gastronomia urbană ridicată la rang de artă. Designul minimalist cu accente de lemn cărbunat creează un cadru intim și rafinat.',
      p2: 'Bucătăria deschisă vă permite să urmăriți spectacolul flăcărilor și arta focului deschis în timp ce vă bucurați de preparatele noastre exclusiviste.',
      cta: 'Descoperă meniul complet',
    },
    menu: {
      title: 'Meniu de Autor',
      subtitle: 'Fiecare preparat este creat cu pasiune și măiestrie culinară',
      categories: {
        all: 'Toate',
        burgers: 'Burgeri de autor',
        grill: 'Steak & Grill',
        starters: 'Gustări',
        sauces: 'Sosuri',
        drinks: 'Băuturi',
      },
      weightUnit: 'g',
      currency: 'MDL',
      ingredients: 'Ingrediente principale',
      allergens: 'Alergeni',
      calories: 'Valoare energetică',
      chefPairing: 'Asociere recomandată',
      close: 'Închide',
      searchPlaceholder: 'Căutare preparate...',
      details: 'Detalii',
    },
    concept: {
      title: 'Conceptul Nostru',
      headline: 'Acolo unde street-food-ul urban întâlnește tehnicile culinare de autor',
      subtitle: 'Gastrobar, grill & street-food premium. Gusturi intense obținute la foc deschis, ingrediente locale maturate și rețete exclusive.',
      storyTitle: 'Povestea #Haipanici',
      storyP1: '#Haipanici a fost creat din dorința de a sparge barierele dintre gastronomia de lux și mâncarea de stradă cinstită și gustoasă. Ne concentrăm pe gusturi primare, intense, accentuate de aroma focului și de combinații neașteptate.',
      storyP2: 'Nu facem compromisuri la calitatea ingredientelor: de la chiflele artizanale coapte zilnic în laboratorul propriu până la sosurile maturate cu mirodenii exotice.',
      storyP3: 'Fiecare burger, fiecare steak și fiecare gustare trece printr-un proces riguros de testare înainte de a ajunge în farfurie.',
      principlesTitle: 'Principii Culinare',
      p1Title: '1. Puritatea Gustului',
      p1Desc: 'Fără aditivi artificiali. Evidențiem aroma naturală a carnelor maturate și a legumelor coapte.',
      p2Title: '2. Focul ca Ingredient',
      p2Desc: 'Cărbunele de lemn oferă acea notă Inconfundabilă de fum pe care nicio plită electrică nu o poate replica.',
      p3Title: '3. Prezentare Editorială',
      p3Desc: 'Designul fiecărui farfurii este minimalist, dar spectaculos — creat pentru a încânta atât gustul, cât și privirea.',
      josperTitle: 'Inima Bucătăriei: Cuptorul Josper',
      josperP1: 'La #Haipanici, folosim celebrul cuptor Josper, care combină avantajele unui grătar cu cele ale unui cuptor tradițional.',
      josperP2: 'Temperatura de peste 350°C sigilează rapid sucurile în interiorul cărnii, oferind o textură fragedă și o crustă perfect caramelizată.',
      josperP3: 'Utilizăm exclusiv cărbune de stejar pentru o aromă nobilă și stabilă.',
      quote: 'Bucătăria adevărată nu înseamnă ingrediente scumpe, ci respect față de foc, timp și materie primă.',
      quoteAuthor: 'Echipa #Haipanici',
      atmosphere: {
        title: 'Atmosferă & Artă',
        p1: 'La #Haipanici, fiecare detaliu reflectă pasiunea pentru gastronomia urbană ridicată la rang de artă. Designul minimalist cu accente de lemn ars creează o atmosferă intimă și rafinată.',
        p2: 'Bucătăria deschisă vă permite să asistați la spectacolul flăcărilor și măiestria preparării cărnii în timp ce savurați preparatele noastre exclusive.',
        feature1Label: 'Bucătărie Deschisă',
        feature1Desc: 'Urmăriți prepararea fiecărui fel la foc viu',
        feature2Label: 'La Lemn',
        feature2Desc: 'Aromă autentică de cărbune',
        feature3Label: 'Selecție de Vinuri',
        feature3Desc: 'Vinuri naturale curate',
        feature4Label: 'Preparate Semnătură',
        feature4Desc: 'Rețete de autor exclusive',
      },
    },
    contacts: {
      title: 'Contacte',
      subtitle: 'Vă așteptăm să trăiți experiența culinară #Haipanici',
      addressTitle: 'Adresă',
      phoneTitle: 'Telefon',
      emailTitle: 'E-mail',
      hoursTitle: 'Program',
      mapPlaceholder: 'Hartă Interactivă Chișinău',
      mapSubtext: 'Ne găsiți în centrul istoric al orașului, într-o locație accesibilă și plină de stil.',
      reservationTitle: 'Rezervă o masă',
      namePlaceholder: 'Numele dvs.',
      phonePlaceholder: 'Număr de telefon',
      datePlaceholder: 'Data',
      timePlaceholder: 'Ora',
      guestsPlaceholder: 'Număr de persoane',
      guestsCount: 'persoane',
      submitReservation: 'Trimite rezervarea',
      successMessageTitle: 'Rezervare recepționată!',
      successMessageDesc: 'Vă mulțumim! Echipa noastră vă va contacta în cel mai scurt timp pentru confirmare.',
    },
    footer: {
      tagline: 'Gastrobar premium cu bucătărie de autor.',
      navigation: 'Navigare',
      contactUs: 'Contact',
      hours: 'Program',
      rights: '© 2026 #Haipanici. Toate drepturile rezervate.',
    },
    badges: {
      hit: 'HIT',
      chefsChoice: 'Specialitate',
      spicy: 'Spicy',
    },
  },
  ru: {
    nav: {
      home: 'Главная',
      menu: 'Меню',
      concept: 'О кухне',
      contacts: 'Контакты',
      seeMenu: 'Смотреть меню',
    },
    hero: {
      tagline: 'GASTROBAR & AUTHOR\'S KITCHEN',
      headline: 'Авторская кухня без компромиссов',
      subtitle: 'Гастробар, гриль и премиальный стрит-фуд. Яркие вкусы на открытом огне, выдержанное мясо и эксклюзивные рецепты.',
      seeMenu: 'Смотреть меню',
      bookTable: 'Забронировать столик',
      badgeText: 'Открытый огонь & Собственная выдержка',
    },
    signature: {
      title: 'Фирменные блюда',
      subtitle: 'Фирменная подборка: самые популярные позиции из нашего меню',
      viewAll: 'Исследовать все меню',
      quickView: 'Быстрый просмотр',
    },
    philosophy: {
      title: 'Философия Гастробара',
      item1Title: 'Авторские рецепты',
      item1Desc: 'Смелые сочетания специй, домашние маринады и соусы, приготовленные с нуля.',
      item2Title: 'Открытый огонь & Josper',
      item2Desc: 'Мясо на дубовых углях сохраняет максимальную сочность и настоящий дымный аромат.',
      item3Title: 'Выдержанные ингредиенты',
      item3Desc: 'Говядина Prime сухого созревания и свежие овощи от местных фермерских хозяйств.',
    },
    atmosphere: {
      title: 'Атмосфера & Мастерство',
      heading: 'Интерьер из обожженного дерева, тёплый свет и драйвовая энергия',
      p1: 'В #Haipanici каждая деталь отражает страсть к концепции городской гастрономии высокого уровня. Минималистичный дизайн с акцентами из обугленного дерева создаёт уютную атмосферу.',
      p2: 'Открытая кухня позволяет наблюдать за языками пламени и жаркой мяса на углях во время приготовления вашего заказа.',
      cta: 'Посмотреть полное меню',
    },
    menu: {
      title: 'Авторское меню',
      subtitle: 'Каждое блюдо создано с любовью и кулинарным мастерством',
      categories: {
        all: 'Все',
        burgers: 'Авторские бургеры',
        grill: 'Стейки и гриль',
        starters: 'Закуски',
        sauces: 'Соусы',
        drinks: 'Напитки',
      },
      weightUnit: 'г',
      currency: 'MDL',
      ingredients: 'Основные ингредиенты',
      allergens: 'Аллергены',
      calories: 'Энергетическая ценность',
      chefPairing: 'Идеальное сочетание',
      close: 'Закрыть',
      searchPlaceholder: 'Поиск блюда...',
      details: 'Подробнее',
    },
    concept: {
      title: 'Наш Концепт',
      headline: 'Где городской стрит-фуд встречается с высокими авторскими техниками',
      subtitle: 'Гастробар, гриль и премиальный стрит-фуд. Яркие вкусы на открытом огне, выдержанное мясо и эксклюзивные рецепты.',
      storyTitle: 'История #Haipanici',
      storyP1: '#Haipanici родился из желания стереть границы между высокой кухней и честной, насыщенной уличной едой. Мы фокусируемся на чистых, мощных вкусах, подчеркнутых огнем и необычными сочетаниями.',
      storyP2: 'Никаких компромиссов в качестве: от ремесленных булочек, выпекаемых каждое утро, до авторских соусов с ферментированными специями.',
      storyP3: 'Каждый бургер, каждый стейк и каждая закуска проходят строгий процесс тестирования перед подачей.',
      principlesTitle: 'Кулинарные Принципы',
      p1Title: '1. Чистота вкуса',
      p1Desc: 'Без искусственных добавок. Раскрываем природный вкус выдержанного мяса и запеченных овощей.',
      p2Title: '2. Огонь как ингредиент',
      p2Desc: 'Древесный уголь дает неповторимую дымную ноту, которую не повторить на обычной плите.',
      p3Title: '3. Редакционная подача',
      p3Desc: 'Минималистичная и эстетичная презентация каждого блюда — удовольствие для глаз и вкуса.',
      josperTitle: 'Сердце кухни: Печь Josper',
      josperP1: 'В #Haipanici мы используем знаменитую печь Josper, которая сочетает в себе преимущества гриля и традиционной печи.',
      josperP2: 'Температура выше 350°C мгновенно запечатывает соки внутри мяса, обеспечивая нежную текстуру и идеальную карамелизированную корочку.',
      josperP3: 'Мы используем исключительно дубовый уголь для благородного и стабильного аромата.',
      quote: 'Настоящая кухня — это не дорогие ингредиенты, а уважение к огню, времени и продукту.',
      quoteAuthor: 'Команда #Haipanici',
      atmosphere: {
        title: 'Атмосфера & Мастерство',
        p1: 'В #Haipanici каждая деталь отражает страсть к концепции городской гастрономии высокого уровня. Минималистичный дизайн с акцентами из обугленного дерева создаёт уютную атмосферу.',
        p2: 'Открытая кухня позволяет наблюдать за языками пламени и жаркой мяса на углях во время приготовления вашего заказа.',
        feature1Label: 'Открытая Кухня',
        feature1Desc: 'Наблюдайте за приготовлением блюд на открытом огне',
        feature2Label: 'На Дровах',
        feature2Desc: 'Аутентичный дымный аромат',
        feature3Label: 'Винная Карта',
        feature3Desc: 'Кураторский отбор натуральных вин',
        feature4Label: 'Фирменные Блюда',
        feature4Desc: 'Эксклюзивные авторские рецепты',
      },
    },
    contacts: {
      title: 'Контакты',
      subtitle: 'Ждем вас в гости за гастрономическими впечатлениями #Haipanici',
      addressTitle: 'Адрес',
      phoneTitle: 'Телефон',
      emailTitle: 'E-mail',
      hoursTitle: 'График',
      mapPlaceholder: 'Интерактивная карта Кишинева',
      mapSubtext: 'Мы находимся в историческом центре города, в стильном и доступном месте.',
      reservationTitle: 'Забронировать столик',
      namePlaceholder: 'Ваше имя',
      phonePlaceholder: 'Номер телефона',
      datePlaceholder: 'Дата',
      timePlaceholder: 'Время',
      guestsPlaceholder: 'Количество гостей',
      guestsCount: 'гостей',
      submitReservation: 'Отправить заявку',
      successMessageTitle: 'Заявка принята!',
      successMessageDesc: 'Спасибо! Наш менеджер свяжется с вами в ближайшее время для подтверждения брони.',
    },
    footer: {
      tagline: 'Премиальный гастробар с авторской кухней.',
      navigation: 'Навигация',
      contactUs: 'Контакты',
      hours: 'График',
      rights: '© 2026 #Haipanici. Все права защищены.',
    },
    badges: {
      hit: 'ХИТ',
      chefsChoice: 'Фирменное',
      spicy: 'Острое',
    },
  },
};
