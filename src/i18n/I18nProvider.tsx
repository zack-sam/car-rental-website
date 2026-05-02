import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "fr" | "ar";

type Dict = Record<string, string>;

const translations: Record<Lang, Dict> = {
  en: {
    "nav.home": "Home",
    "nav.fleet": "Fleet",
    "nav.book": "Book",
    "nav.about": "About",
    "nav.reserve": "Reserve",
    "common.from": "From",
    "common.day": "/day",
    "common.seats": "seats",
    "common.back": "Back to fleet",
    "common.included": "Included",
    "common.total": "Total",

    "hero.tag": "Est. 2014 · Members-only fleet",
    "hero.title1": "Drive something",
    "hero.title2": "considered.",
    "hero.sub": "A discreet, hand-picked fleet of automobiles for the few who notice the difference. Reserved by the day, delivered to your door.",
    "hero.cta1": "Browse the fleet",
    "hero.cta2": "Reserve now",

    "phil.curated": "Curated",
    "phil.curatedT": "Six cars. Each chosen, none repeated.",
    "phil.door": "Door-to-door",
    "phil.doorT": "Concierge delivery within 90 minutes.",
    "phil.allin": "All-inclusive",
    "phil.allinT": "Insurance, fuel, and 24/7 support.",
    "phil.flex": "Flexible",
    "phil.flexT": "Daily, weekly, or by the season.",

    "fleet.tag": "The Fleet",
    "fleet.title": "Six cars, six characters.",
    "fleet.viewAll": "View all",

    "cta.tag": "Become a member",
    "cta.title": "A quieter way to drive the best.",
    "cta.sub": "Members receive priority delivery, seasonal access to limited models, and a dedicated concierge for trips beyond the city.",
    "cta.btn": "Start a reservation",

    "cars.tag": "The Fleet",
    "cars.cars": "cars",
    "cars.title": "Every car here, we'd drive ourselves.",
    "cars.sub": "Sorted by character, not horsepower. Filter by silhouette to find your weekend.",
    "cars.empty": "No cars in this silhouette yet.",
    "cat.All": "All",
    "cat.Sedan": "Sedan",
    "cat.SUV": "SUV",
    "cat.Coupe": "Coupe",
    "cat.Convertible": "Convertible",
    "cat.Sports": "Sports",
    "cat.Crossover": "Crossover",

    "details.specs.seats": "Seats",
    "details.specs.trans": "Transmission",
    "details.specs.fuel": "Fuel",
    "details.specs.top": "Top speed",
    "details.reserve": "Reserve this car",

    "book.tag": "Reservation",
    "book.title": "Compose your trip.",
    "book.choose": "Choose car",
    "book.pickup": "Pick-up date",
    "book.dropoff": "Drop-off date",
    "book.city": "Delivery city",
    "book.name": "Full name",
    "book.email": "Email",
    "book.rate": "Daily rate",
    "book.days": "Days",
    "book.insurance": "Insurance",
    "book.delivery": "Delivery",
    "book.confirm": "Confirm reservation",
    "book.invalid.title": "Pick valid dates",
    "book.invalid.desc": "Drop-off must be after pick-up.",
    "book.toast.title": "Reservation requested",
    "book.success.title": "Reservation received.",
    "book.success.sub": "A concierge will confirm",
    "book.success.sub2": "within the hour.",
    "book.day": "day",
    "book.days_plural": "days",

    "about.tag": "About",
    "about.title": "We rent fewer cars on purpose.",
    "about.intro": "Maison Auto began in a converted Mission garage in 2014, with two cars and a notebook of clients. A decade later, the notebook is digital and the fleet has grown — but only just. We believe restraint is luxury, and that the best driving experience starts with a car someone has truly chosen for you.",
    "about.b1.t": "Considered",
    "about.b1.d": "Each car in the fleet is selected by our two founders, then lived with for a month before it's offered.",
    "about.b2.t": "Quiet",
    "about.b2.d": "No upsells, no add-ons, no fine print. The price you see is what you pay, fuel and insurance included.",
    "about.b3.t": "Personal",
    "about.b3.d": "A single concierge follows your reservation from booking to return. They'll know your name.",
    "about.s1": "Years driving",
    "about.s2": "Cars in fleet",
    "about.s3": "Trips delivered",
    "about.s4": "Avg. rating",
    "about.cta.t": "Come for a drive.",
    "about.cta.d": "Reservations open daily. Or visit the garage in person — the espresso is always on.",
    "about.cta.b": "Reserve a car",

    "lang.welcome": "Choose your language",
    "lang.sub": "Select a language to continue.",
  },
  fr: {
    "nav.home": "Accueil",
    "nav.fleet": "Flotte",
    "nav.book": "Réserver",
    "nav.about": "À propos",
    "nav.reserve": "Réserver",
    "common.from": "À partir de",
    "common.day": "/jour",
    "common.seats": "places",
    "common.back": "Retour à la flotte",
    "common.included": "Inclus",
    "common.total": "Total",

    "hero.tag": "Depuis 2014 · Flotte sur réservation",
    "hero.title1": "Conduisez quelque chose de",
    "hero.title2": "réfléchi.",
    "hero.sub": "Une flotte discrète et soigneusement sélectionnée pour celles et ceux qui remarquent la différence. Réservée à la journée, livrée à votre porte.",
    "hero.cta1": "Découvrir la flotte",
    "hero.cta2": "Réserver",

    "phil.curated": "Sélectionné",
    "phil.curatedT": "Six voitures. Chacune choisie, aucune répétée.",
    "phil.door": "Porte-à-porte",
    "phil.doorT": "Livraison conciergerie en 90 minutes.",
    "phil.allin": "Tout inclus",
    "phil.allinT": "Assurance, carburant et assistance 24/7.",
    "phil.flex": "Flexible",
    "phil.flexT": "À la journée, à la semaine ou à la saison.",

    "fleet.tag": "La Flotte",
    "fleet.title": "Six voitures, six caractères.",
    "fleet.viewAll": "Voir tout",

    "cta.tag": "Devenir membre",
    "cta.title": "Une façon plus discrète de conduire l'exception.",
    "cta.sub": "Les membres bénéficient d'une livraison prioritaire, d'un accès saisonnier à des modèles limités et d'un concierge dédié pour les voyages.",
    "cta.btn": "Commencer une réservation",

    "cars.tag": "La Flotte",
    "cars.cars": "voitures",
    "cars.title": "Chaque voiture ici, nous la conduirions.",
    "cars.sub": "Classées par caractère, pas par puissance. Filtrez par silhouette pour trouver votre week-end.",
    "cars.empty": "Aucune voiture dans cette silhouette.",
    "cat.All": "Toutes",
    "cat.Sedan": "Berline",
    "cat.SUV": "SUV",
    "cat.Coupe": "Coupé",
    "cat.Convertible": "Cabriolet",
    "cat.Sports": "Sport",
    "cat.Crossover": "Crossover",

    "details.specs.seats": "Places",
    "details.specs.trans": "Transmission",
    "details.specs.fuel": "Carburant",
    "details.specs.top": "Vitesse max",
    "details.reserve": "Réserver cette voiture",

    "book.tag": "Réservation",
    "book.title": "Composez votre voyage.",
    "book.choose": "Choisir la voiture",
    "book.pickup": "Date de prise",
    "book.dropoff": "Date de retour",
    "book.city": "Ville de livraison",
    "book.name": "Nom complet",
    "book.email": "Email",
    "book.rate": "Tarif journalier",
    "book.days": "Jours",
    "book.insurance": "Assurance",
    "book.delivery": "Livraison",
    "book.confirm": "Confirmer la réservation",
    "book.invalid.title": "Choisissez des dates valides",
    "book.invalid.desc": "Le retour doit être après la prise.",
    "book.toast.title": "Réservation demandée",
    "book.success.title": "Réservation reçue.",
    "book.success.sub": "Un concierge confirmera",
    "book.success.sub2": "sous une heure.",
    "book.day": "jour",
    "book.days_plural": "jours",

    "about.tag": "À propos",
    "about.title": "Nous louons moins de voitures, volontairement.",
    "about.intro": "Maison Auto a vu le jour en 2014 dans un garage de Mission, avec deux voitures et un carnet de clients. Dix ans plus tard, le carnet est numérique et la flotte s'est étoffée — mais à peine. La retenue est un luxe, et la meilleure expérience de conduite commence par une voiture vraiment choisie pour vous.",
    "about.b1.t": "Réfléchi",
    "about.b1.d": "Chaque voiture est sélectionnée par nos deux fondateurs, puis utilisée pendant un mois avant d'être proposée.",
    "about.b2.t": "Discret",
    "about.b2.d": "Pas de suppléments, pas d'options cachées. Le prix affiché est le prix payé, carburant et assurance inclus.",
    "about.b3.t": "Personnel",
    "about.b3.d": "Un seul concierge suit votre réservation de bout en bout. Il connaîtra votre prénom.",
    "about.s1": "Années au volant",
    "about.s2": "Voitures en flotte",
    "about.s3": "Trajets livrés",
    "about.s4": "Note moyenne",
    "about.cta.t": "Venez faire un tour.",
    "about.cta.d": "Réservations ouvertes tous les jours. Ou passez au garage — l'espresso est toujours prêt.",
    "about.cta.b": "Réserver une voiture",

    "lang.welcome": "Choisissez votre langue",
    "lang.sub": "Sélectionnez une langue pour continuer.",
  },
  ar: {
    "nav.home": "الرئيسية",
    "nav.fleet": "الأسطول",
    "nav.book": "احجز",
    "nav.about": "من نحن",
    "nav.reserve": "احجز",
    "common.from": "ابتداءً من",
    "common.day": "/يوم",
    "common.seats": "مقاعد",
    "common.back": "العودة إلى الأسطول",
    "common.included": "مشمول",
    "common.total": "المجموع",

    "hero.tag": "منذ 2014 · أسطول حصري",
    "hero.title1": "قُد سيارة",
    "hero.title2": "مختارة بعناية.",
    "hero.sub": "أسطول راقٍ ومنتقى بعناية لمن يلاحظ الفرق. يُحجز باليوم ويُسلَّم إلى بابك.",
    "hero.cta1": "تصفح الأسطول",
    "hero.cta2": "احجز الآن",

    "phil.curated": "منتقى",
    "phil.curatedT": "ست سيارات. كل واحدة مختارة، ولا تكرار.",
    "phil.door": "من الباب إلى الباب",
    "phil.doorT": "توصيل بخدمة الكونسيرج خلال 90 دقيقة.",
    "phil.allin": "شامل كل شيء",
    "phil.allinT": "تأمين ووقود ودعم على مدار الساعة.",
    "phil.flex": "مرن",
    "phil.flexT": "يومياً، أسبوعياً أو موسمياً.",

    "fleet.tag": "الأسطول",
    "fleet.title": "ست سيارات، ست شخصيات.",
    "fleet.viewAll": "عرض الكل",

    "cta.tag": "كن عضواً",
    "cta.title": "طريقة أهدأ لقيادة الأفضل.",
    "cta.sub": "يحصل الأعضاء على أولوية التسليم ووصول موسمي إلى موديلات محدودة وكونسيرج مخصص للرحلات.",
    "cta.btn": "ابدأ الحجز",

    "cars.tag": "الأسطول",
    "cars.cars": "سيارات",
    "cars.title": "كل سيارة هنا، نقودها بأنفسنا.",
    "cars.sub": "مرتبة حسب الشخصية لا حسب القوة. صفِّ حسب الشكل لتجد عطلتك.",
    "cars.empty": "لا توجد سيارات بهذا الشكل بعد.",
    "cat.All": "الكل",
    "cat.Sedan": "سيدان",
    "cat.SUV": "دفع رباعي",
    "cat.Coupe": "كوبيه",
    "cat.Convertible": "مكشوفة",
    "cat.Sports": "رياضية",
    "cat.Crossover": "كروس أوفر",

    "details.specs.seats": "المقاعد",
    "details.specs.trans": "ناقل الحركة",
    "details.specs.fuel": "الوقود",
    "details.specs.top": "السرعة القصوى",
    "details.reserve": "احجز هذه السيارة",

    "book.tag": "الحجز",
    "book.title": "صمّم رحلتك.",
    "book.choose": "اختر السيارة",
    "book.pickup": "تاريخ الاستلام",
    "book.dropoff": "تاريخ الإرجاع",
    "book.city": "مدينة التسليم",
    "book.name": "الاسم الكامل",
    "book.email": "البريد الإلكتروني",
    "book.rate": "السعر اليومي",
    "book.days": "الأيام",
    "book.insurance": "التأمين",
    "book.delivery": "التسليم",
    "book.confirm": "تأكيد الحجز",
    "book.invalid.title": "اختر تواريخ صحيحة",
    "book.invalid.desc": "يجب أن يكون الإرجاع بعد الاستلام.",
    "book.toast.title": "تم استلام طلب الحجز",
    "book.success.title": "تم استلام الحجز.",
    "book.success.sub": "سيؤكد الكونسيرج",
    "book.success.sub2": "خلال ساعة.",
    "book.day": "يوم",
    "book.days_plural": "أيام",

    "about.tag": "من نحن",
    "about.title": "نؤجر سيارات أقل عن قصد.",
    "about.intro": "بدأت Maison Auto عام 2014 في كراج صغير، بسيارتين ودفتر عملاء. بعد عقد من الزمن، أصبح الدفتر رقمياً وكبر الأسطول قليلاً فقط. نؤمن بأن الاعتدال هو الفخامة، وأن أفضل تجربة قيادة تبدأ بسيارة اختيرت لك حقاً.",
    "about.b1.t": "مدروس",
    "about.b1.d": "تُختار كل سيارة من قبل المؤسسَين، وتُجرَّب لمدة شهر قبل عرضها.",
    "about.b2.t": "هادئ",
    "about.b2.d": "لا إضافات، لا شروط خفية. السعر المعروض هو ما تدفعه، شاملاً الوقود والتأمين.",
    "about.b3.t": "شخصي",
    "about.b3.d": "كونسيرج واحد يتابع حجزك من البداية إلى النهاية. سيعرف اسمك.",
    "about.s1": "سنوات من القيادة",
    "about.s2": "سيارات في الأسطول",
    "about.s3": "رحلة سُلِّمت",
    "about.s4": "متوسط التقييم",
    "about.cta.t": "تعال للقيادة.",
    "about.cta.d": "الحجوزات مفتوحة يومياً. أو زُر الكراج شخصياً — القهوة جاهزة دوماً.",
    "about.cta.b": "احجز سيارة",

    "lang.welcome": "اختر لغتك",
    "lang.sub": "اختر لغة للمتابعة.",
  },
};

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
  dir: "ltr" | "rtl";
};

const I18nContext = createContext<Ctx | null>(null);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = typeof window !== "undefined" ? (localStorage.getItem("lang") as Lang | null) : null;
    return saved ?? "en";
  });

  const dir: "ltr" | "rtl" = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = (l: Lang) => {
    localStorage.setItem("lang", l);
    setLangState(l);
  };

  const t = (key: string) => translations[lang][key] ?? translations.en[key] ?? key;

  return <I18nContext.Provider value={{ lang, setLang, t, dir }}>{children}</I18nContext.Provider>;
};

export const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
};

export const hasChosenLang = () => typeof window !== "undefined" && !!localStorage.getItem("lang");
