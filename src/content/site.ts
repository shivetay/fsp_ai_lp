// Cała treść strony w jednym miejscu. Edytuj tutaj, komponenty tylko ją renderują.

export const site = {
  brand: "ŁD", // monogram w logo
  siteName: "Łukasz Dawidowicz – AI i automatyzacje", // nazwa witryny dla Google i social mediów
  brandTag: "AI i automatyzacje",
  name: "Łukasz Dawidowicz",
  role: "Wdrożenia AI i automatyzacja procesów dla małych firm",
  tagline:
    "Pomagam lokalnym firmom z Wrocławia i Dolnego Śląska wejść w świat AI bez ryzyka i bez żargonu. Automatyzuję powtarzalną pracę, żebyście Ty i Twój zespół mieli więcej czasu dla klientów.",
  // Dane kontaktowe: puste pole = element się nie wyświetla.
  email: "kontakt@fsplukaszdawidowicz.pl",
  phone: "+48 697 449 932",
  location: "Wrocław i Dolny Śląsk, zdalnie w całej Polsce",
  city: "Wrocław",
  region: "Dolny Śląsk",
  linkedin: "https://www.linkedin.com/in/%C5%82ukasz-dawidowicz-698a59b6/",
  github: "https://github.com/shivetay",
  googleReview: "https://g.page/r/CeYqvpT75LZBECE/review", // link do wystawienia opinii w Google
  company: {
    legalName: "FSP Łukasz Dawidowicz",
    lines: ["NIP: 6922391957", "REGON: 52477552800000"],
  },
};

export const nav = [
  { href: "#o-mnie", label: "O mnie" },
  { href: "#uslugi", label: "Usługi" },
  { href: "#procesy", label: "Procesy" },
  { href: "#branze", label: "Branże" },
  { href: "#roi", label: "Kalkulator ROI" },
  { href: "realizacje", label: "Realizacje" },
  { href: "#jak-pracuje", label: "Jak pracuję" },
  { href: "#faq", label: "FAQ" },
];

export const heroPoints = [
  "Bezpłatna rozmowa i analiza",
  "Stała cena przed startem",
  "Działające demo w kilka dni",
];

// O mnie: wstęp, że jestem developerem, plus wdrożenia AI.
export const about = {
  title: "Developer, który wdraża AI w praktyce",
  paragraphs: [
    "Jestem programistą z kilkuletnim doświadczeniem komercyjnym. Budowałem aplikacje webowe i mobilne dla dużych marek, między innymi marketplace market.orange.pl, aplikacje mobile web w AirSlate i platformy VOD na Smart TV.",
    "Od dłuższego czasu pracuję przy projektach z AI: integracje modeli językowych, asystenci oparci na dokumentach firmy, automatyczne przetwarzanie danych. Prowadzę też własny produkt, clusterboard.pl, platformę do współpracy dla freelancerów.",
    "Teraz przenoszę to doświadczenie do małych firm. Wiem, jak zbudować rozwiązanie, które działa stabilnie, a nie tylko ładnie wygląda na prezentacji. Rozmawiam prostym językiem i zaczynam od tego, co da Ci najszybszy efekt.",
  ],
  aiInfo: [
    { title: "Modele AI", text: "Claude, OpenAI i modele open source, dobrane do zadania i budżetu." },
    { title: "Twoje dane", text: "Asystenci uczeni na Twoich dokumentach, cennikach i FAQ (RAG)." },
    { title: "Integracje", text: "Poczta, kalendarz, CRM, arkusze, systemy fakturowe, Messenger, WhatsApp." },
    { title: "Bezpieczeństwo", text: "Konta i klucze należą do Ciebie, rozwiązania zgodne z RODO." },
  ],
};

export const stack = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Zustand"] },
  { group: "Backend", items: ["Node.js", "Express"] },
  { group: "Testing", items: ["Jest", "Playwright", "Cypress"] },
  { group: "Database", items: ["MongoDB", "PostgreSQL"] },
  { group: "AI i automatyzacje", items: ["Claude", "OpenAI", "RAG", "n8n", "Make", "Activepieces", "Zapier"] },
];

export const services = [
  {
    slug: "wdrozenie-ai",
    title: "Wdrożenie AI w firmie",
    lead: "AI czyta, sortuje i przygotowuje pierwsze wersje. Decyzje zostają po Twojej stronie.",
    points: [
      "Asystent na stronie lub w Messengerze, który odpowiada na podstawie Twojego cennika i FAQ",
      "Szkice odpowiedzi na maile, które przeglądasz i wysyłasz",
      "Odczyt danych z faktur i PDF-ów do arkusza lub systemu księgowego",
      "Szkice ofert i opisów produktów według Twoich wzorów",
      "Krótkie szkolenie zespołu: do czego AI się nadaje, a do czego nie",
    ],
  },
  {
    slug: "automatyzacja-procesow",
    title: "Automatyzacja procesów",
    lead: "Dane z maila, formularza czy sklepu trafiają tam, gdzie trzeba, bez ręcznego przepisywania.",
    points: [
      "Połączenie poczty, kalendarza, arkuszy, CRM i systemu faktur",
      "Przypomnienia, potwierdzenia i raporty wysyłane automatycznie",
      "Gotowe platformy (n8n, Make, Activepieces) albo własny kod, gdy one nie wystarczą",
      "Testy na Twoich danych przed uruchomieniem",
      "Opis każdej automatyzacji: co robi i skąd bierze dane",
    ],
  },
  {
    slug: "wsparcie-i-utrzymanie",
    title: "Wsparcie i utrzymanie",
    lead: "Automatyzacje psują się, gdy zmieni się zewnętrzne narzędzie. Pilnuję tego za Ciebie.",
    points: [
      "Monitoring i powiadomienie, gdy coś przestanie działać",
      "Poprawki po zmianach w narzędziach, z których korzystasz",
      "Kontrola kosztów AI i platform",
      "Zmiany i nowe automatyzacje, gdy firma ich potrzebuje",
      "Krótkie miesięczne podsumowanie: co działało i co poprawiłem",
    ],
  },
];

// Przykładowe procesy, które automatyzuję.
export const processes = [
  { title: "Obsługa zapytań", text: "AI czyta maila lub wiadomość, kategoryzuje ją i przygotowuje odpowiedź." },
  { title: "Rezerwacje i przypomnienia", text: "Zapisy online, SMS lub mail dzień przed wizytą, mniej nieobecności." },
  { title: "Faktury i koszty", text: "Odczyt faktur kosztowych, wpis do arkusza lub systemu, wysyłka do księgowej." },
  { title: "Oferty i wyceny", text: "Wycena z formularza w kilka minut, wygenerowana według Twojego cennika." },
  { title: "Opinie klientów", text: "Automatyczna prośba o opinię Google po zakończonej usłudze." },
  { title: "Raporty", text: "Cotygodniowe podsumowanie sprzedaży, rezerwacji czy kosztów na maila." },
  { title: "Dokumenty i umowy", text: "Umowy, protokoły i potwierdzenia uzupełniane danymi klienta." },
  { title: "Wiedza w firmie", text: "Asystent, który odpowiada pracownikom na pytania o procedury i cenniki." },
  { title: "Zamówienia", text: "Zamówienia z maila lub sklepu trafiają prosto do magazynu i faktur." },
];

// Branże: lokalne małe firmy, które chcą wejść w AI.
export const industries = [
  { slug: "gabinety", name: "Gabinety i usługi medyczne", example: "rezerwacje, przypomnienia, odpowiedzi na pytania pacjentów" },
  { slug: "salony-beauty", name: "Salony beauty i fryzjerskie", example: "zapisy, przypomnienia, opinie Google, posty" },
  { slug: "restauracje", name: "Restauracje i kawiarnie", example: "rezerwacje stolików, zamówienia, menu i social media" },
  { slug: "biura-rachunkowe", name: "Biura rachunkowe", example: "odczyt faktur, zbieranie dokumentów od klientów" },
  { slug: "nieruchomosci", name: "Nieruchomości", example: "opisy ofert, obsługa zapytań, umawianie prezentacji" },
  { slug: "warsztaty", name: "Warsztaty i serwisy", example: "przyjęcia zleceń, statusy napraw, przypomnienia o przeglądach" },
  { slug: "firmy-budowlane", name: "Firmy budowlane i remontowe", example: "wyceny i oferty, zapytania, faktury, raporty z budowy, harmonogram ekip" },
  { slug: "sklepy", name: "Sklepy lokalne i e-commerce", example: "opisy produktów, obsługa klienta, zamówienia" },
  { slug: "szkoly-i-kursy", name: "Szkoły i kursy", example: "zapisy, płatności, materiały i komunikacja z kursantami" },
];

// Opis pracy: jak wygląda współpraca.
export const workSteps = [
  {
    step: "01",
    title: "Bezpłatna konsultacja",
    text: "Rozmawiamy online albo spotykamy się na miejscu we Wrocławiu lub na Dolnym Śląsku. Zbieram informacje o tym, jak dziś pracujecie, i szukam miejsc, w których AI sprawdzi się najlepiej. Bez opłat i bez zobowiązań.",
    free: true,
  },
  {
    step: "02",
    title: "Analiza procesów",
    text: "Robię pełny przegląd procesów w firmie: kto, co i jak często robi ręcznie. Wskazuję, co warto zautomatyzować najpierw i ile to da, razem z wyliczeniem ROI.",
  },
  {
    step: "03",
    title: "Projekt i pokaz rozwiązania",
    text: "Projektuję automatyzację i pokazuję działający prototyp na Twoich danych. Widzisz efekt, zanim zdecydujesz o wdrożeniu. Dostajesz stałą cenę i termin.",
  },
  {
    step: "04",
    title: "Wdrożenie",
    text: "Podłączam rozwiązanie do Twoich narzędzi, testuję je w codziennej pracy i szkolę zespół. Dostajesz prostą instrukcję obsługi.",
  },
  {
    step: "05",
    title: "Wsparcie i optymalizacja",
    text: "Monitoruję działanie, poprawiam to, co wymaga dopracowania, i rozwijam automaty razem z firmą. Regularnie sprawdzamy, ile czasu realnie oszczędzacie.",
  },
];

export const faq = [
  {
    q: "Mam małą firmę. Czy AI ma dla mnie sens?",
    a: "Tak, często większy niż w dużej firmie. Przy kilku osobach każda zaoszczędzona godzina jest od razu widoczna. Zaczynamy od jednego procesu i sprawdzamy efekt w kalkulatorze ROI.",
  },
  {
    q: "Nie znam się na technologii. Czy to problem?",
    a: "Nie. Moją rolą jest przełożenie technologii na prosty efekt. Ty mówisz, co Cię męczy, ja proponuję rozwiązanie i uczę z niego korzystać.",
  },
  {
    q: "Ile to kosztuje?",
    a: "Proste automaty to koszt rzędu kilkuset złotych, większe wdrożenia AI wyceniam po analizie. Zawsze dostajesz stałą cenę przed startem. Dochodzą niewielkie miesięczne koszty platformy (Make, n8n lub Activepieces, zwykle 0–200 zł) i API modelu AI (zwykle kilka do kilkunastu złotych). Wszystkie wyliczam z góry, a kalkulator ROI pokazuje różnice między platformami.",
  },
  {
    q: "Ile trwa wdrożenie?",
    a: "Prototyp zwykle w 3 do 7 dni roboczych, pełne wdrożenie w 2 do 4 tygodni, zależnie od liczby narzędzi do połączenia.",
  },
  {
    q: "Czy moje dane i dane klientów są bezpieczne?",
    a: "Tak. Pracuję na kontach należących do Ciebie, podpisuję NDA i umowę powierzenia danych. Dobieram narzędzia zgodne z RODO.",
  },
  {
    q: "Co, jeśli coś przestanie działać?",
    a: "W ramach opieki monitoruję automaty i naprawiam problemy, zanim zauważy je Twój zespół.",
  },
];

// Domyślne wartości kalkulatora ROI.
export const roiDefaults = {
  people: 2,
  hoursPerWeek: 5,
  hourlyCost: 60,
  automationPct: 60,
  setupCost: 4000,
  runsPerMonth: 150, // ile razy miesięcznie uruchamia się automatyzacja
  steps: 5, // ile kroków ma jeden przepływ
};
