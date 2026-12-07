/* eslint-disable react-refresh/only-export-components --
   This module intentionally contains no React components. It only provides
   translation data, routing helpers, the language context and hooks. */
import { createContext, useContext } from 'react';

export type Lang = 'sk' | 'en';
export const LANGS: Lang[] = ['sk', 'en'];

/** Page keys and their per-language URL slugs. Services stay a single page. */
export const PAGES = {
  home: { sk: '', en: '' },
  offers: { sk: 'ponuky', en: 'offers' },
  services: { sk: 'sluzby', en: 'services' },
  gallery: { sk: 'galeria', en: 'gallery' },
  about: { sk: 'o-nas', en: 'about' },
  contact: { sk: 'kontakt', en: 'contact' },
} as const;

export type PageKey = keyof typeof PAGES;

/** One day (or day range) of an offer itinerary. */
export interface OfferDay {
  day: string;
  text: string;
}

/** A single offer on the Offers page. Prices come from the supplied catalogue. */
export interface OfferItem {
  name: string;
  duration: string;
  price: string;
  badges: string[];
  description: string;
  activities: string[];
  includes: string[];
  /** Services paid separately (e.g. Prague attraction entrances). */
  excludes?: string[];
  /** Note flagged for verification (e.g. the Zakopane 6-nights vs 5-days mismatch). */
  note?: string;
  program: OfferDay[];
}

export function pagePath(lang: Lang, page: PageKey): string {
  const slug = PAGES[page][lang];
  return `/${lang}${slug ? `/${slug}` : ''}`;
}

export function pageFromSlug(lang: Lang, slug: string): PageKey | null {
  for (const key of Object.keys(PAGES) as PageKey[]) {
    if (PAGES[key][lang] === slug && slug !== '') return key;
  }
  return null;
}

export const LangContext = createContext<Lang>('sk');
export function useLang(): Lang {
  return useContext(LangContext);
}

const sk = {
  meta: {
    home: ['NOXA Events — Spájame firmy so zážitkami', 'NOXA Events je školská cvičná firma, ktorá firmám sprostredkúva firemné večierky a oslavy, teambuildingy a galavečery.'],
    offers: ['Ponuky — NOXA Events', 'Zájazdy a pobyty pre firmy: Thajsko, Vysoké Tatry, Zakopané, Slovenský raj a Praha. Ceny za osobu — sprostredkúva študentská cvičná firma NOXA Events.'],
    services: ['Služby — NOXA Events', 'Sprostredkujeme firemné večierky a oslavy, teambuildingy a galavečery. Pomôžeme vám nájsť vhodné možnosti a overených partnerov.'],
    gallery: ['Galéria — NOXA Events', 'Ilustračné fotografie — inšpirácia atmosférou firemných podujatí.'],
    about: ['O nás — NOXA Events', 'NOXA Events je školská cvičná firma zameraná na sprostredkovanie firemných podujatí.'],
    contact: ['Kontakt — NOXA Events', 'Napíšte nám o vašej predstave — predstavíme vám vhodné možnosti. E-mail a Instagram NOXA Events.'],
  } as Record<PageKey, [string, string]>,
  nav: { home: 'Domov', offers: 'Ponuky', services: 'Služby', gallery: 'Galéria', about: 'O nás', contact: 'Kontakt' },
  common: {
    langLabel: 'Prepnúť jazyk',
    menu: 'Menu',
    close: 'Zavrieť',
    rights: 'Všetky práva vyhradené',
    navLabel: 'Hlavná navigácia',
    footerLabel: 'Pätička',
    skipLink: 'Preskočiť na obsah',
    instagramLabel: 'NOXA Events na Instagrame',
    slogan: 'Ty si vytvoríš príležitosť, my vytvoríme zážitok.',
  },
  home: {
    kicker: 'Sprostredkovanie firemných podujatí',
    titleA: 'Spájame firmy',
    titleB: 'so zážitkami.',
    heroText: 'Pomáhame firmám nájsť formát, priestor a partnerov pre ich podujatie — od firemného večierku cez teambuilding až po galavečer. Napíšte nám svoju predstavu a my vám predstavíme vhodné možnosti.',
    ctaContact: 'Napíšte nám',
    ctaGallery: 'Pozrieť galériu',
    scroll: 'Scroll',
    aboutKicker: 'Kto sme',
    aboutTitle: 'Školská cvičná firma, ktorá spája firmy so zážitkami',
    aboutText: 'NOXA Events vznikla v rámci výučby a funguje ako skutočná firma — sprostredkúva firmám firemné podujatia a spája ich s vhodnými možnosťami a overenými partnermi.',
    aboutMore: 'Viac o nás',
    galleryKicker: 'Galéria',
    galleryTitle: 'Atmosféra, ktorá nás inšpiruje',
    galleryNote: 'Fotografie sú ilustračné — nepredstavujú konkrétne realizácie NOXA Events.',
    galleryAll: 'Celá galéria',
    ctaTitle: 'Máte predstavu o svojom podujatí?',
    ctaText: 'Napíšte nám — predstavíme vám vhodné možnosti a partnerov.',
  },
  services: {
    kicker: 'Služby',
    title: 'Čo pre vás sprostredkujeme',
    intro: 'Špecializujeme sa na tri typy firemných podujatí. Pri všetkých plníme rolu sprostredkovateľa: na základe vašej predstavy vyhľadáme vhodné možnosti a spojíme vás s overenými partnermi, ktorí sa o prípravu postarajú.',
    items: [
      {
        title: 'Firemné večierky a oslavy',
        text: 'Vianočné večierky, výročia, jubileá aj oslavy úspechov. Pomôžeme vám nájsť formát, priestor a dodávateľov, ktorí z vašej oslavy vytvoria zážitok.',
        points: ['Návrh formátu a programu', 'Výber vhodného priestoru', 'Overení dodávatelia'],
      },
      {
        title: 'Teambuildingy',
        text: 'Programy, ktoré posilnia tímového ducha — od športových výziev cez tvorivé workshopy po celodenné výlety. Sprostredkujeme vám overených organizátorov a vhodné lokality.',
        points: ['Výber programu podľa tímu', 'Lokality a kapacity', 'Overení organizátori'],
      },
      {
        title: 'Galavečery a slávnostné podujatia',
        text: 'Plesy, vyhlásenia výsledkov, ocenenia aj slávnostné otvorenia. Spojíme vás s partnermi, ktorí pripravia scenériu, program aj priebeh večera.',
        points: ['Scenár a program večera', 'Dekorácia a atmosféra', 'Dodávatelia služieb'],
      },
    ],
    processKicker: 'Ako to funguje',
    processTitle: 'Od predstavy k podujatiu',
    steps: [
      { title: 'Napíšte nám', text: 'Opíšte nám príležitosť, približný počet hostí a svoju predstavu.' },
      { title: 'Vyhľadáme možnosti', text: 'Na základe vašich požiadaviek vyhľadáme vhodné formáty, priestory a partnerov.' },
      { title: 'Predstavíme návrh', text: 'Dostanete prehľad možností, aby ste si mohli vybrať tú správnu.' },
      { title: 'Dohodneme spoluprácu', text: 'Spojíme vás s vybranými partnermi a dohodneme všetky detaily.' },
    ],
    cta: 'Napíšte nám o svojej predstave',
  },
  offers: {
    kicker: 'Ponuky',
    title: 'Zájazdy a pobyty pre vašu firmu',
    intro: 'Vybrané zájazdy a pobyty, ktoré vám vieme sprostredkovať — od exotického Thajska cez Vysoké Tatry a Zakopané až po Slovenský raj a Prahu. Ceny sú uvedené za osobu vrátane služieb uvedených pri každej ponuke.',
    disclaimer: 'NOXA Events je študentská cvičná firma — ponuky sprostredkúvame a ich realizáciu zabezpečujú overení partneri.',
    activitiesLabel: 'Hlavné aktivity',
    includesLabel: 'Cena zahŕňa',
    excludesLabel: 'Cena nezahŕňa',
    programLabel: 'Program zájazdu',
    perPerson: '/ osoba',
    verifyLabel: 'Na overenie',
    cta: 'Mám záujem o túto ponuku',
    items: [
      {
        name: 'Thajsko',
        duration: '7 dní · 6 nocí',
        price: '1 680 €',
        badges: ['All inclusive'],
        description: 'Sedemdňový exotický zájazd do Thajska s ubytovaním na 6 nocí. Počas celého pobytu máte stravu formou all inclusive a v cene sú aj všetky vstupy a poplatky.',
        activities: [
          'Pobyt v Thajsku s plnou all inclusive starostlivosťou',
          'Výlety a atrakcie podľa programu zájazdu — vstupy sú v cene',
          'Oddych bez starostí: strava aj poplatky sú zahrnuté',
        ],
        includes: ['Ubytovanie na 6 nocí', 'Strava all inclusive', 'Vstupy a poplatky'],
        program: [
          { day: 'Deň 1', text: 'Odlet do Thajska, prílet a ubytovanie na 6 nocí.' },
          { day: 'Dni 2–6', text: 'Pobyt all inclusive — výlety a atrakcie podľa programu zájazdu, vstupy a poplatky sú v cene.' },
          { day: 'Deň 7', text: 'Odlet z Thajska a návrat na Slovensko.' },
        ],
      },
      {
        name: 'Vysoké Tatry',
        duration: '3 dni · 2 noci',
        price: '799 €',
        badges: ['All inclusive'],
        description: 'Trojdňový pobyt vo Vysokých Tatrách v Grand Hotely Bellevue. Strava je formou all inclusive a v cene sú vstupy aj poplatky.',
        activities: [
          'Pobyt v srdci Vysokých Tatier',
          'Výlety do tatranskej prírody — vstupy sú v cene',
          'Relax a all inclusive strava v Grand Hotely Bellevue',
        ],
        includes: ['Ubytovanie na 2 noci — Grand Hotel Bellevue', 'Strava all inclusive', 'Vstupy a poplatky'],
        program: [
          { day: 'Deň 1', text: 'Príchod do Grand Hotela Bellevue, ubytovanie na 2 noci, večera formou all inclusive.' },
          { day: 'Deň 2', text: 'Celodenný program vo Vysokých Tatrách — výlety s vysokohorskou atmosférou, vstupy a poplatky sú v cene.' },
          { day: 'Deň 3', text: 'Raňajky, záverečný program a odchod.' },
        ],
      },
      {
        name: 'Zakopané',
        duration: '7 dní · 6 nocí',
        price: '859 €',
        badges: [],
        description: 'Zájazd do Zakopaného, srdca poľských Tatier. Pobyt trvá 7 dní (6 nocí), pričom pripravený program pokrýva 5 dní.',
        activities: [
          'Objavovanie Zakopaného a jeho okolia',
          'Horská atmosféra poľskej strany Tatier',
          'Pripravený program na 5 dní z 7-dňového pobytu',
        ],
        includes: ['Ubytovanie na 6 nocí', 'Pripravený program na 5 dní'],
        program: [
          { day: 'Deň 1', text: 'Príchod do Zakopaného a ubytovanie.' },
          { day: 'Dni 2–4', text: 'Objavovanie Zakopaného a okolia podľa programu.' },
          { day: 'Deň 5', text: 'Záverečný program a odchod.' },
        ],
      },
      {
        name: 'Slovenský raj',
        duration: '3 dni · 2 noci',
        price: '369 €',
        badges: ['Wellness', 'Teambuilding'],
        description: 'Trojdňový teambuildingový pobyt v Slovenskom raji s ubytovaním na 2 noci, stravou, wellness, vstupmi a poplatkami v cene.',
        activities: [
          'Teambuildingové aktivity v prírode',
          'Turistika a výlety po Slovenskom raji — vstupy sú v cene',
          'Wellness na doplnenie energie',
        ],
        includes: ['Ubytovanie na 2 noci', 'Strava', 'Wellness', 'Vstupy, teambuildingové aktivity a poplatky'],
        program: [
          { day: 'Deň 1', text: 'Príchod do Slovenského raja, ubytovanie na 2 noci, večer wellness.' },
          { day: 'Deň 2', text: 'Teambuildingové aktivity a výlet po Slovenskom raji — vstupy sú v cene, večer wellness.' },
          { day: 'Deň 3', text: 'Raňajky, záverečné aktivity a odchod.' },
        ],
      },
      {
        name: 'Praha',
        duration: '3 dni · 2 noci',
        price: '290 €',
        badges: ['Min. 7 osôb'],
        description: 'Trojdňový zájazd do Prahy s ubytovaním na 2 noci s raňajkami a zabezpečenou dopravou. Vstupy na atrakcie si vyberiete a platíte samostatne. Ponuka je určená pre minimálne 7 účastníkov.',
        activities: [
          'Objavovanie Prahy — 3 dni v hlavnom meste',
          'Atrakcie podľa vlastného výberu (vstupy nie sú v cene)',
          'Zabezpečená doprava tam aj späť',
        ],
        includes: ['Ubytovanie na 2 noci s raňajkami', 'Doprava'],
        excludes: ['Vstupy na atrakcie sa platia samostatne'],
        program: [
          { day: 'Deň 1', text: 'Odchod, príchod do Prahy a ubytovanie na 2 noci, večer v meste.' },
          { day: 'Deň 2', text: 'Celodenné objavovanie Prahy — atrakcie podľa vlastného výberu, vstupy sa platia samostatne.' },
          { day: 'Deň 3', text: 'Raňajky, posledné prechádzky mestom a odjazd.' },
        ],
      },
    ] as OfferItem[],
  },
  gallery: {
    kicker: 'Galéria',
    title: 'Atmosféra',
    note: 'Všetky fotografie sú ilustračné a zachytávajú atmosféru a inšpiráciu. Nepredstavujú skutočné realizácie NOXA Events.',
    captions: ['Kreatívne prostredie', 'Backstage príprav', 'Workshop v exteriéri', 'Letné stretnutie', 'Neformálny networking', 'Aktivita pri vode'],
  },
  about: {
    kicker: 'O nás',
    title: 'NOXA Events',
    p1: 'NOXA Events je školská cvičná firma zameraná na sprostredkovanie firemných podujatí. Vznikla v rámci výučby, kde si jej členovia osvojujú prax podnikania — od prvého kontaktu so zákazníkom po dohodnutie spolupráce.',
    p2: 'Našou úlohou je spájať firmy so zážitkami. Podujatia neorganizujeme vlastnými silami — na základe vašej predstavy vyhľadáme vhodné možnosti a sprostredkujeme vám overených partnerov, ktorí sa o realizáciu postarajú.',
    p3: 'Dôležitá je pre nás pravdivosť: žiadne vymyslené referencie, štatistiky ani sľuby, ktoré by sme nemohli splniť. Čo sľúbime, to splníme — alebo vám povieme pravdu vopred.',
  },
  contact: {
    kicker: 'Kontakt',
    title: 'Ozvite sa nám',
    text: 'Máte termín, príležitosť alebo len hrubú predstavu? Napíšte nám — radi ju s vami rozoberieme a predstavíme vám vhodné možnosti.',
    emailLabel: 'E-mail',
    email: 'eventsnoxa@gmail.com',
    instagramLabel: 'Instagram',
    instagramHandle: '@noxaevents_',
    instagramUrl: 'https://www.instagram.com/noxaevents_/',
    directTitle: 'Kontakt priamo',
    form: {
      title: 'Napíšte nám',
      noteFallback: 'Formulár zatiaľ odosiela správy cez váš e-mailový program — po kliknutí na Odoslať sa správa pripraví a doručí na eventsnoxa@gmail.com.',
      name: 'Vaše meno',
      company: 'Spoločnosť (nepovinné)',
      email: 'Váš e-mail',
      type: 'Typ podujatia',
      typeOptions: ['Firemný večierok alebo oslava', 'Teambuilding', 'Galavečer alebo slávnostné podujatie', 'Iné'],
      message: 'Vaša správa',
      messageHint: 'Príležitosť, približný počet hostí, termín, predstava…',
      required: 'Toto pole je povinné.',
      emailInvalid: 'Zadajte platnú e-mailovú adresu.',
      submit: 'Odoslať správu',
      sending: 'Odosielam…',
      success: 'Ďakujeme za správu. Ozveme sa vám s vhodnými možnosťami.',
      successFallback: 'Správa sa pripravila vo vašom e-mailovom programe — stačí ju odoslať.',
      error: 'Správu sa nepodarilo odoslať. Skúste to znova, alebo nám napíšte priamo na e-mail uvedený nižšie.',
      honeypot: 'Nepíšte sem nič',
    },
  },
  notFound: {
    title: 'Stránka sa nenašla',
    text: 'Adresa, ktorú ste otvorili, neexistuje alebo bola presunutá.',
    back: 'Späť na Domov',
  },
};

const en: typeof sk = {
  meta: {
    home: ['NOXA Events — Connecting businesses with experiences', 'NOXA Events is a school practice company that connects businesses with company parties, teambuilding and gala events.'],
    offers: ['Offers — NOXA Events', 'Trips and stays for companies: Thailand, High Tatras, Zakopane, Slovak Paradise and Prague. Per-person prices — arranged by the student practice company NOXA Events.'],
    services: ['Services — NOXA Events', 'We connect you with company parties and celebrations, teambuilding and gala events. We help you find the right options and trusted partners.'],
    gallery: ['Gallery — NOXA Events', 'Illustrative photographs — inspiration from the atmosphere of corporate events.'],
    about: ['About — NOXA Events', 'NOXA Events is a school practice company focused on connecting businesses with events.'],
    contact: ['Contact — NOXA Events', 'Tell us about your vision — we will present suitable options. E-mail and Instagram of NOXA Events.'],
  } as Record<PageKey, [string, string]>,
  nav: { home: 'Home', offers: 'Offers', services: 'Services', gallery: 'Gallery', about: 'About', contact: 'Contact' },
  common: {
    langLabel: 'Switch language',
    menu: 'Menu',
    close: 'Close',
    rights: 'All rights reserved',
    navLabel: 'Main navigation',
    footerLabel: 'Footer',
    skipLink: 'Skip to content',
    instagramLabel: 'NOXA Events on Instagram',
    slogan: 'You create the opportunity, we create the experience.',
  },
  home: {
    kicker: 'Connecting companies with events',
    titleA: 'Connecting businesses',
    titleB: 'with experiences.',
    heroText: 'We help companies find the right format, venue and partners for their event — from company parties through teambuilding to gala evenings. Tell us your vision and we will present suitable options.',
    ctaContact: 'Get in touch',
    ctaGallery: 'View gallery',
    scroll: 'Scroll',
    aboutKicker: 'Who we are',
    aboutTitle: 'A school practice company connecting businesses with experiences',
    aboutText: 'NOXA Events was created as part of school education and works like a real company — it connects businesses with events and links them with suitable options and trusted partners.',
    aboutMore: 'More about us',
    galleryKicker: 'Gallery',
    galleryTitle: 'The atmosphere that inspires us',
    galleryNote: 'Photography is illustrative — it does not depict actual NOXA Events productions.',
    galleryAll: 'Full gallery',
    ctaTitle: 'Have a vision for your event?',
    ctaText: 'Tell us — we will present suitable options and partners.',
  },
  services: {
    kicker: 'Services',
    title: 'What we connect you with',
    intro: 'We specialise in three types of corporate events. In all of them we act as the connecting party: based on your vision we search for suitable options and connect you with trusted partners who take care of the preparation.',
    items: [
      {
        title: 'Company parties & celebrations',
        text: 'Christmas parties, anniversaries, jubilees and success celebrations. We help you find the format, venue and suppliers who turn your celebration into an experience.',
        points: ['Format and programme proposal', 'Choosing the right venue', 'Trusted suppliers'],
      },
      {
        title: 'Teambuilding',
        text: 'Programmes that strengthen team spirit — from sports challenges through creative workshops to full-day trips. We connect you with trusted organisers and suitable locations.',
        points: ['Programme matched to your team', 'Locations and capacities', 'Trusted organisers'],
      },
      {
        title: 'Gala evenings & ceremonial events',
        text: 'Balls, results announcements, awards and grand openings. We connect you with partners who prepare the scenery, programme and course of the evening.',
        points: ['Evening scenario and programme', 'Decoration and atmosphere', 'Service suppliers'],
      },
    ],
    processKicker: 'How it works',
    processTitle: 'From vision to event',
    steps: [
      { title: 'Tell us', text: 'Describe the occasion, the approximate number of guests and your vision.' },
      { title: 'We search', text: 'Based on your requirements we search for suitable formats, venues and partners.' },
      { title: 'We present a proposal', text: 'You receive an overview of options so you can choose the right one.' },
      { title: 'We agree on cooperation', text: 'We connect you with the chosen partners and arrange all the details.' },
    ],
    cta: 'Tell us about your vision',
  },
  offers: {
    kicker: 'Offers',
    title: 'Trips and stays for your company',
    intro: 'Selected trips and stays we can arrange for you — from exotic Thailand through the High Tatras and Zakopane to Slovak Paradise and Prague. Prices are per person and include the services listed with each offer.',
    disclaimer: 'NOXA Events is a student practice company — we act as an intermediary and the trips are delivered by trusted partners.',
    activitiesLabel: 'Main activities',
    includesLabel: 'Price includes',
    excludesLabel: 'Price does not include',
    programLabel: 'Trip programme',
    perPerson: 'per person',
    verifyLabel: 'To be verified',
    cta: 'I am interested in this offer',
    items: [
      {
        name: 'Thailand',
        duration: '7 days · 6 nights',
        price: '€1,680',
        badges: ['All inclusive'],
        description: 'A seven-day exotic trip to Thailand with 6 nights of accommodation. Meals are all inclusive throughout the stay, and all entrances and fees are included in the price.',
        activities: [
          'A stay in Thailand with full all-inclusive care',
          'Excursions and attractions according to the trip programme — entrances included',
          'Carefree relaxation: meals and fees are covered',
        ],
        includes: ['6 nights of accommodation', 'All-inclusive meals', 'Entrances and fees'],
        program: [
          { day: 'Day 1', text: 'Flight to Thailand, arrival and check-in for 6 nights.' },
          { day: 'Days 2–6', text: 'All-inclusive stay — excursions and attractions according to the trip programme, entrances and fees included.' },
          { day: 'Day 7', text: 'Departure from Thailand and return home.' },
        ],
      },
      {
        name: 'High Tatras',
        duration: '3 days · 2 nights',
        price: '€799',
        badges: ['All inclusive'],
        description: 'A three-day stay in the High Tatras at the Grand Hotel Bellevue. Meals are all inclusive and entrances and fees are included in the price.',
        activities: [
          'A stay in the heart of the High Tatras',
          'Trips into the Tatra nature — entrances included',
          'Relaxation and all-inclusive dining at the Grand Hotel Bellevue',
        ],
        includes: ['2 nights of accommodation — Grand Hotel Bellevue', 'All-inclusive meals', 'Entrances and fees'],
        program: [
          { day: 'Day 1', text: 'Arrival at the Grand Hotel Bellevue, check-in for 2 nights, all-inclusive dinner.' },
          { day: 'Day 2', text: 'Full-day programme in the High Tatras — trips with a high-mountain atmosphere, entrances and fees included.' },
          { day: 'Day 3', text: 'Breakfast, closing programme and departure.' },
        ],
      },
      {
        name: 'Zakopane',
        duration: '7 days · 6 nights',
        price: '€859',
        badges: [],
        description: 'A trip to Zakopane, the heart of the Polish Tatra Mountains. The stay lasts 7 days (6 nights), with a prepared programme covering 5 days.',
        activities: [
          'Discovering Zakopane and its surroundings',
          'The mountain atmosphere of the Polish Tatras',
          'A prepared programme covering 5 of the 7 days',
        ],
        includes: ['6 nights of accommodation', 'Prepared programme covering 5 days'],
        program: [
          { day: 'Day 1', text: 'Arrival in Zakopane and check-in.' },
          { day: 'Days 2–4', text: 'Discovering Zakopane and its surroundings according to the programme.' },
          { day: 'Day 5', text: 'Closing programme and departure.' },
        ],
      },
      {
        name: 'Slovak Paradise',
        duration: '3 days · 2 nights',
        price: '€369',
        badges: ['Wellness', 'Teambuilding'],
        description: 'A three-day teambuilding stay in Slovak Paradise with 2 nights of accommodation, meals, wellness, entrances and fees included in the price.',
        activities: [
          'Teambuilding activities in nature',
          'Hiking and trips around Slovak Paradise — entrances included',
          'Wellness to recharge your energy',
        ],
        includes: ['2 nights of accommodation', 'Meals', 'Wellness', 'Entrances, teambuilding activities and fees'],
        program: [
          { day: 'Day 1', text: 'Arrival in Slovak Paradise, check-in for 2 nights, wellness in the evening.' },
          { day: 'Day 2', text: 'Teambuilding activities and a trip around Slovak Paradise — entrances included, wellness in the evening.' },
          { day: 'Day 3', text: 'Breakfast, closing activities and departure.' },
        ],
      },
      {
        name: 'Prague',
        duration: '3 days · 2 nights',
        price: '€290',
        badges: ['Min. 7 people'],
        description: 'A three-day trip to Prague with 2 nights of accommodation with breakfast and arranged transport. Attraction entrances are chosen and paid separately. The offer requires a minimum of 7 participants.',
        activities: [
          'Discovering Prague — 3 days in the capital',
          'Attractions of your own choice (entrances not included)',
          'Arranged transport there and back',
        ],
        includes: ['2 nights of accommodation with breakfast', 'Transport'],
        excludes: ['Entrance fees to attractions are paid separately'],
        program: [
          { day: 'Day 1', text: 'Departure, arrival in Prague and check-in for 2 nights, evening in the city.' },
          { day: 'Day 2', text: 'Full day discovering Prague — attractions of your own choice, entrances paid separately.' },
          { day: 'Day 3', text: 'Breakfast, last walks through the city and departure.' },
        ],
      },
    ] as OfferItem[],
  },
  gallery: {
    kicker: 'Gallery',
    title: 'Atmosphere',
    note: 'All photographs are illustrative, capturing atmosphere and inspiration. They do not depict actual NOXA Events productions.',
    captions: ['Creative environment', 'Behind the scenes', 'Outdoor workshop', 'Summer gathering', 'Informal networking', 'Waterside activity'],
  },
  about: {
    kicker: 'About us',
    title: 'NOXA Events',
    p1: 'NOXA Events is a school practice company focused on connecting businesses with events. It was created as part of school education, where its members learn the practice of business — from the first contact with a customer to agreeing on cooperation.',
    p2: 'Our role is connecting businesses with experiences. We do not organise events with our own resources — based on your vision we search for suitable options and connect you with trusted partners who take care of the realisation.',
    p3: 'Truthfulness matters to us: no invented references, statistics or promises we could not keep. What we promise, we deliver — or we tell you the truth in advance.',
  },
  contact: {
    kicker: 'Contact',
    title: 'Get in touch',
    text: 'Have a date, an occasion or just a rough idea? Write to us — we will gladly discuss it with you and present suitable options.',
    emailLabel: 'E-mail',
    email: 'eventsnoxa@gmail.com',
    instagramLabel: 'Instagram',
    instagramHandle: '@noxaevents_',
    instagramUrl: 'https://www.instagram.com/noxaevents_/',
    directTitle: 'Contact us directly',
    form: {
      title: 'Write to us',
      noteFallback: 'For now the form sends messages through your e-mail program — after clicking Send, the message is prepared and delivered to eventsnoxa@gmail.com.',
      name: 'Your name',
      company: 'Company (optional)',
      email: 'Your e-mail',
      type: 'Type of event',
      typeOptions: ['Company party or celebration', 'Teambuilding', 'Gala or ceremonial event', 'Other'],
      message: 'Your message',
      messageHint: 'Occasion, approximate number of guests, date, vision…',
      required: 'This field is required.',
      emailInvalid: 'Enter a valid e-mail address.',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Thank you for your message. We will get back to you with suitable options.',
      successFallback: 'The message was prepared in your e-mail program — just send it.',
      error: 'The message could not be sent. Please try again, or write to us directly at the e-mail address below.',
      honeypot: 'Do not write anything here',
    },
  },
  notFound: {
    title: 'Page not found',
    text: 'The address you opened does not exist or has moved.',
    back: 'Back to Home',
  },
};

export const translations: Record<Lang, typeof sk> = { sk, en };
export function useT() {
  return translations[useLang()];
}
