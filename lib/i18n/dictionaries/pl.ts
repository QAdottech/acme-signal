import type { Dictionary } from "./en";

export const pl: Dictionary = {
  site: {
    name: "ACME Signal",
    tagline: "System CRM, który trzyma wszystkie relacje w zasięgu wzroku.",
  },
  nav: {
    features: "Funkcje",
    pricing: "Cenik",
    customers: "Klienci",
    security: "BezpieczeÅ„stwo",
    about: "O nas",
    careers: "Kariera",
    contact: "Kontakt",
    login: "Zaloguj się",
    getStarted: "Get started",
    openMenu: "Otwórz menu",
    language: "Język",
    skipToContent: "Przejdź do treści",
  },
  footer: {
    product: "Produkt",
    company: "Firma",
    legal: "Informacje prawne",
    copyright: "© 2024 ACME Signal. Wszelkie prawa zastrzeżone.",
    privacy: "Polityka prywatności",
    terms: "Regulamin",
  },
  home: {
    metaTitle: "ACME Signal – system CRM, który trzyma wszystkie relacje w zasięgu wzroku",
    metaDescription:
      "Zarządzaj kontaktami, organizacjami, transakcjami i zadaniami w jednym szybkim, przejrzystym systemie CRM. Wysyłaj oferty do podpisu bez wychodzenia z transakcji.",
    eyebrow: "CRM dla zespołów, które sprzedają dzięki zaufaniu",
    title: "Każda relacja, każda transakcja, jeden przejrzysty obraz.",
    subtitle:
      "ACME Signal łączy Twoje kontakty, organizacje, lejek sprzedaży i zadania, dzięki czemu zespół zawsze wie, z kim porozmawiać jako następnym i dlaczego.",
    primaryCta: "Zacznij za darmo",
    secondaryCta: "Zobacz, jak to działa",
    note: "Karta kredytowa nie jest wymagana. Konfiguracja zajmuje mniej niż dziesięć minut.",
    trustedBy: {
      one: "Zaufał nam {count} zespół",
      few: "Zaufały nam { count } zespoły",
      many: "Zaufało nam {count} zespoły na całym świecie",
      other: "Zaufało nam {count} zespołu na całym świecie",
    },
    stats: [
      { value: "38%", label: "krótszy cykl sprzedaży średnio" },
      { value: "10 min", label: "typowy czas konfiguracji" },
      { value: "99,95%", label: "dostępności w ostatnich 12 miesiącach" },
    ],
    featuresTitle: "Wszystko, czego potrzebuje Twój zespół, i nic ponad to",
    featuresSubtitle:
      "Skoncentrowany zestaw narzędzi do zarządzania relacjami od pierwszego „cześć” po podpisaną umowę.",
    features: [
      {
        title: "Kontakty i organizacje",
        body: "Zarzadzaj kontaktami i firmami razem z cala ich historia, tagami, notatkami i pelna os czasu aktywnosci.",
      },
      {
        title: "Wizualny rurociąg sprzedaży",
        body: "Przeciągaj transakcje między etapami, zobacz, co jest zagrożone, i prognozuj przychody z pewnością.",
      },
      {
        title: "Zadania, które podążają za transakcją",
        body: "Nigdy nie zgub kontaktu następczego. Zadania są powiązane z osobami i transakcjami, do których należą.",
      },
      {
        title: "Wbudowana poczta e-mail",
        body: "Pisz i wysyłaj e-maile z dowolnego rekordu, a całą korespondencję zachowaj w jednym miejscu.",
      },
      {
        title: "Wyślij do podpisu",
        body: "Zamień transakcję w ofertę i zbierz prawnie wiążący podpis w kilku kliknięciach.",
      },
      {
        title: "Raporty, którym możesz zaufać",
        body: "Raporty dotyczące lejka, aktywności i skuteczności, które aktualizują się podczas pracy zespołu.",
      },
    ],
    stepsTitle: "Gotowe w trzech krokach",
    steps: [
      {
        title: "Zaimportuj dane",
        body: "Wczytaj kontakty i organizacje z arkusza kalkulacyjnego albo zacznij od zera.",
      },
      {
        title: "Dopasuj lejek sprzedaży",
        body: "Nazwij etapy, zaproś zespół i przygotuj listy, na których pracujesz.",
      },
      {
        title: "Zamykaj z klarownością",
        body: "Wracaj do klientów na czas, wysyłaj oferty i obserwuj, jak lejek się porusza.",
      },
    ],
    testimonial: {
      quote:
        "Zastąpiliśmy trzy narzędzia systemem ACME Signal. Nasi handlowcy wreszcie ufają lejkowi sprzedaży, ja również.",
      name: "Maya Lindqvist",
      role: "Dyrektor sprzedaży, Northwind Freight",
    },
    ctaTitle: "Chcesz wyraźnie widzieć swój lejek sprzedaży?",
    ctaBody: "Załóż przestrzeń roboczą w kilka minut i zaproś zespół, gdy będziesz gotowy.",
  },
  features: {
    metaTitle: "Funkcje",
    metaDescription:
      "Kontakty, organizacje, lejek sprzedaży, zadania, poczta, e-podpisy i raporty w jednym systemie CRM.",
    title: "Jedna przestrzeń robocza dla całej ścieżki klienta",
    subtitle:
      "Od pierwszej rozmowy po podpisaną umowę ACME Signal synchronizuje Twój zespół.",
    sections: [
      {
        title: "Kontakty i organizacje",
        body: "Jeden rekord z wyszukiwarką dla każdej osoby i firmy, z którą współpracujesz.",
        bullets: [
          "Tagi, własne listy i zapisane filtry",
          "Notatki i pełna oś czasu aktywności",
          "Import i eksport z arkuszy kalkulacyjnych",
        ],
      },
      {
        title: "Lejek sprzedaży",
        body: "Oceń kondycję lejka jednym spojrzeniem i przesuwaj transakcje dalej przeciągnięciem.",
        bullets: [
          "Konfigurowalne etapy i wartości transakcji",
          "Historia etapów każdej transakcji",
          "Prognozy przychodów według etapu",
        ],
      },
      {
        title: "Zadania i przypomnienia",
        body: "Zamień każdą rozmowę w kolejny krok i dopilnuj, aby został wykonany.",
        bullets: [
          "Terminy, osoby odpowiedzialne i priorytety",
          "Powiązane z osobami, organizacjami i transakcjami",
          "Widok skrzynki z tym, co jest do zrobienia dziś",
        ],
      },
      {
        title: "Poczta e-mail",
        body: "Pisz, wysyłaj i śledź e-maile z poziomu rekordu, którego dotyczą.",
        bullets: [
          "Szablony wielokrotnego użytku",
          "Korespondencja przypisana do kontaktów",
          "Powiadomienia, gdy coś wymaga odpowiedzi",
        ],
      },
      {
        title: "Wyślij do podpisu",
        body: "Zamykaj transakcje szybciej dzięki ofertom, które można podpisać na każdym urządzeniu.",
        bullets: [
          "Strony ofert w Twojej identyfikacji wizualnej",
          "Podpis wpisany lub narysowany",
          "Podpisana kopia zapisana przy transakcji",
        ],
      },
      {
        title: "Raporty",
        body: "Odpowiadaj na pytania zarządu bez eksportowania danych do arkusza kalkulacyjnego.",
        bullets: [
          "Raporty lejka i skuteczności sprzedaży",
          "Aktywność według członka zespołu",
          "Własne raporty, które można zapisać i udostępnić",
        ],
      },
    ],
    ctaTitle: "Zobacz to na własnych danych",
    ctaBody: "Załóż bezpłatną przestrzeń roboczą i zaimportuj pierwsze kontakty już dziś.",
  },
  pricing: {
    metaTitle: "Cennik",
    metaDescription: "Prosty cennik za użytkownika. Zacznij za darmo i przejdź na wyższy plan, gdy zespół urośnie.",
    title: "Prosty cennik, który rośnie razem z zespołem",
    subtitle: "Zacznij za darmo. Przejdź na wyższy plan, gdy potrzebujesz więcej osób, historii lub kontroli.",
    perUserMonth: "za użytkownika / miesiąc",
    free: "Za darmo",
    mostPopular: "Najpopularniejszy",
    billingNote: "Ceny nie zawierają VAT. Rozliczenie miesięczne, rezygnacja w dowolnej chwili.",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "Dla osób indywidualnych i bardzo małych zespołów, które chcą się uporządkować.",
        features: [
          "Do 3 użytkowników",
          "1000 kontaktów",
          "Jeden rurociąg",
          "Wsparcie społeczności",
        ],
        cta: "Zacznij za darmo",
      },
      {
        id: "team",
        name: "Team",
        description: "Dla rosnących zespołów sprzedaży, które muszą pracować razem.",
        features: [
          "Nieograniczona liczba kontaktów",
          "Wiele lejków sprzedaży",
          "Poczta e-mail i szablony",
          "Wyślij do podpisu",
          "Raporty standardowe",
        ],
        cta: "Wybierz Team",
      },
      {
        id: "business",
        name: "Business",
        description: "Dla organizacji, które potrzebują kontroli i wglądu w dane.",
        features: [
          "Wszystko z planu Team",
          "Własne raporty",
          "Role i uprawnienia",
          "Logowanie jednokrotne (SSO)",
          "Priorytetowe wsparcie",
        ],
        cta: "Wybierz Business",
      },
    ],
    faqTitle: "Najczęstsze pytania",
    faq: [
      {
        q: "Czy mogę wypróbować ACME Signal przed zakupem?",
        a: "Tak. Plan Starter jest bezpłatny na zawsze, a Państwo mogą w każdej chwili rozpocząć okres próbny planu Team bez karty kredytowej.",
      },
      {
        q: "Jak działają rozliczenia?",
        a: "Płacisz co miesiąc za każdego aktywnego użytkownika (od 29.00 PLN). Dodawaj i usuwaj osoby, kiedy chcesz, a my rozliczymy różnicę proporcjonalnie.",
      },
      {
        q: "Czy mogę zaimportować dotychczasowe dane?",
        a: "Oczywiście. Prześlij arkusz z kontaktami lub organizacjami i zmapuj kolumny w kilku kliknięciach.",
      },
      {
        q: "Czy oferujecie zniżki dla organizacji non-profit?",
        a: "Tak. Skontaktuj się z nami, a przygotujemy dla Ciebie plan Team ze zniżką.",
      },
    ],
  },
  customers: {
    metaTitle: "Klienci",
    metaDescription: "Przekonaj się, jak zespoły sprzedaży używają ACME Signal, by utrzymać relacje i transakcje w ruchu.",
    title: "Zespoły, które sprzedają dzięki zaufaniu, wybierają ACME Signal",
    subtitle: "Kilka sposobów, w jakie nasi klienci mają każdą relację w zasięgu wzroku.",
    teamsCount: {
      one: "{count} zespół korzysta z ACME Signal każdego dnia",
      few: "{count} zespoły korzystają z ACME Signal każdego dnia",
      many: "{count} zespoły korzystają z ACME Signal każdego dnia",
      other: "{count} zespołu korzysta z ACME Signal każdego dnia",
    },
    resultLabel: "Wynik",
    stories: [
      {
        company: "Northwind Freight",
        industry: "Logistyka",
        quote:
          "Nasi handlowcy trzymali transakcje w głowach i w arkuszach. Teraz każde przekazanie jest czyste, a każdy kontakt odbywa się na czas.",
        person: "Maya Lindqvist, dyrektor sprzedaży",
        result: "38%",
        resultText: "krótszy cykl sprzedaży w pierwszych sześciu miesiącach",
      },
      {
        company: "Brightside Studio",
        industry: "Agencja kreatywna",
        quote:
          "Podpisane oferty wracały do nas po kilku dniach. Z ACME Signal klienci podpisują je tego samego popołudnia.",
        person: "Tomasz Kowalski, partner zarządzający",
        result: "3x",
        resultText: "szybciej od oferty do podpisanej umowy",
      },
      {
        company: "Fjord & Field",
        industry: "Żywność i napoje",
        quote:
          "To pierwszy CRM, który cały mój zespół naprawdę otwiera każdego ranka. Nie przeszkadza i pokazuje to, co ważne.",
        person: "Elin Andersson, kierowniczka operacyjna",
        result: "92%",
        resultText: "zadań następczych wykonanych na czas",
      },
    ],
  },
  security: {
    metaTitle: "Bezpieczeństwo",
    metaDescription: "Jak ACME Signal chroni dane Twoich klientów.",
    title: "Dane Twoich klientów zasługują na poważną ochronę",
    subtitle:
      "Bezpieczeństwo jest wpisane w sposób, w jaki projektujemy, budujemy i utrzymujemy ACME Signal.",
    items: [
      {
        title: "Szyfrowanie na każdym kroku",
        body: "Dane są szyfrowane podczas przesyłania protokołem TLS 1.3 oraz w spoczynku algorytmem AES-256.",
      },
      {
        title: "Dostęp pod Twoją kontrolą",
        body: "Role, uprawnienia i logowanie jednokrotne pozwalają zdecydować, kto co widzi.",
      },
      {
        title: "Hosting w UE",
        body: "Dane klientów są przechowywane w europejskich centrach danych z codziennymi kopiami zapasowymi.",
      },
      {
        title: "Niezależne audyty",
        body: "Co roku poddajemy się audytowi i regularnie zlecamy testy penetracyjne stronom trzecim.",
      },
      {
        title: "Prywatność w standardzie",
        body: "Zbieramy tylko to, czego potrzebujemy, a Ty możesz w każdej chwili wyeksportować lub usunąć swoje dane.",
      },
      {
        title: "Niezawodność domyślnie",
        body: "Redundantna infrastruktura i ciągły monitoring sprawiają, że Twój zespół może pracować bez przerw.",
      },
    ],
    lastReview: "Ostatni przegląd: 04/12/2026",
    nextAudit: "Nasz następny audyt zaplanowano na {date}.",
    reportCta: "Poproś o nasz raport bezpieczeństwa",
  },
  about: {
    metaTitle: "O nas",
    metaDescription: "Tworzymy spokojne, przemyślane oprogramowanie dla zespołów, którym zależy na klientach.",
    title: "Tworzymy oprogramowanie dla ludzi, którzy dbają o ludzi",
    subtitle:
      "ACME Signal zaczęło się od prostej frustracji: narzędzi do obsługi klientów, które utrudniały pracę zamiast ją ułatwiać.",
    missionTitle: "Nasza misja",
    mission:
      "Dać każdemu zespołowi jasny i uczciwy obraz relacji z klientami, bez bałaganu, zbędnej papierkowej roboty i długiej nauki.",
    valuesTitle: "Co jest dla nas ważne",
    values: [
      {
        title: "Przejrzystość zamiast chaosu",
        body: "Każdy ekran powinien dobrze odpowiadać na jedno pytanie. Jeśli funkcja nie zasługuje na swoje miejsce, znika.",
      },
      {
        title: "Klient na pierwszym miejscu",
        body: "Rozmawiamy z klientami co tydzień, a ich problemy kształtują naszą mapę drogową.",
      },
      {
        title: "Zrównoważone tempo",
        body: "Świetne produkty tworzą zespoły wypoczęte, ciekawe świata i życzliwe wobec siebie.",
      },
    ],
    timelineTitle: "Nasza historia",
    timeline: [
      {
        year: "2021",
        title: "Pomysł",
        body: "Troje przyjaciół szkicuje prostszy CRM na tablicy w Sztokholmie.",
      },
      {
        year: "2022",
        title: "Pierwsi klienci",
        body: "ACME Signal startuje w zamkniętej wersji beta z dwunastoma zespołami sprzedaży.",
      },
      {
        year: "2024",
        title: "Wyślij do podpisu",
        body: "Pojawiają się oferty i e-podpisy, które domykają drogę od leada do umowy.",
      },
      {
        year: "2026",
        title: "Rośniemy w całej Europie",
        body: "Zespoły z ponad trzydziestu krajów korzystają dziś z ACME Signal każdego dnia.",
      },
    ],
  },
  careers: {
    metaTitle: "Kariera",
    metaDescription: "Dołącz do małego, przyjaznego zespołu, który tworzy CRM, z którego ludzie naprawdę lubią korzystać.",
    title: "Pomóż nam zbudować CRM, z którego ludzie lubią korzystać",
    subtitle: "Jesteśmy małym zespołem otwartym na pracę zdalną, z wielkimi ambicjami i spokojnym stylem pracy.",
    perksTitle: "Dlaczego warto z nami pracować",
    perks: [
      {
        title: "Elastycznie i zdalnie",
        body: "Pracuj z domu, z naszego biura w Sztokholmie albo z kawiarni. Twój kalendarz należy do Ciebie.",
      },
      {
        title: "Budżet na rozwój",
        body: "Każda osoba w zespole dostaje roczny budżet na książki, kursy i konferencje.",
      },
      {
        title: "Hojny urlop",
        body: "Pięć tygodni urlopu oraz czas na regenerację po dużych premierach.",
      },
      {
        title: "Prawdziwa odpowiedzialność",
        body: "Małe zespoły, realny wpływ i bezpośredni kontakt z ludźmi, którzy korzystają z tego, co tworzysz.",
      },
    ],
    rolesTitle: "Otwarte stanowiska",
    roles: [
      { title: "Senior Full-Stack Engineer", location: "Zdalnie (Europa)", type: "Pełny etat" },
      { title: "Projektant produktu", location: "Sztokholm lub zdalnie", type: "Full-time" },
      { title: "Customer Success Manager", location: "Warszawa lub zdalnie", type: "Pełny etat" },
    ],
    apply: "Aplikuj e-mailem",
    noRole: "Nie widzisz swojej roli? Napisz do nasz zespół, chętnie Cię poznamy.",
  },
  contact: {
    metaTitle: "Kontakt",
    metaDescription: "Porozmawiaj z naszym zespołem sprzedaży, wsparcia lub prasowym.",
    title: "Chętnie z Tobą porozmawiamy",
    subtitle: "Wybierz odpowiedni kanał, a odpowie Ci prawdziwy człowiek.",
    channels: [
      {
        title: "Sprzedaż",
        body: "Pytania o plany, ceny lub demo dla Twojego zespołu.",
        value: "sales@acme-signal.example",
        href: "mailto:sales@acme-signal.example",
      },
      {
        title: "Wsparcie",
        body: "Pomoc z przestrzenią roboczą, importem lub czymkolwiek, co nie działa.",
        value: "support@acme-signal.example",
        href: "mailto:support@acme-signal.example",
      },
      {
        title: "Prasa",
        body: "Prośby o wywiady, materiały marki i zapytania prasowe.",
        value: "press@acme-signal.example",
        href: "mailto:press@acme-signal.example",
      },
      {
        title: "Bezpieczeństwo",
        body: "Zgłoś lukę w zabezpieczeniach lub poproś o naszą dokumentację bezpieczeństwa.",
        value: "security@acme-signal.example",
        href: "mailto:security@acme-signal.example",
      },
    ],
    officeTitle: "Odwiedź nas",
    office: "ACME Signal AB, Drottninggatan 1, 111 51 Sztokholm, Szwecja",
    hours: "Poniedziałek–piątek, 9:00 AM–5:00 PM CET",
  },
  notFound: {
    title: "Nie znaleziono strony",
    body: "Strona, której szukasz, nie istnieje lub została przeniesiona.",
    cta: "Wróć na stronę główną",
  },
};
