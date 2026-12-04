import type { Dictionary } from "./en";

export const sv: Dictionary = {
  site: {
    name: "ACME Signal",
    tagline: "CRM-systemet som håller koll på alla relationer.",
  },
  nav: {
    features: "Funktioner",
    pricing: "Priser",
    customers: "Kunder",
    security: "Säkerhet",
    about: "Om oss",
    careers: "Jobba hos oss",
    contact: "Kontakt",
    login: "Logga in",
    getStarted: "Kom igång",
    openMenu: "Open menu",
    language: "Språk",
    skipToContent: "Hoppa till innehåll",
  },
  footer: {
    product: "Produkt",
    company: "Företag",
    legal: "Juridik",
    copyright: "© {year} ACME Signal. Alla rättigheter förbehållna.",
    privacy: "Integritetspolicy",
    terms: "Användarvillkor",
  },
  home: {
    metaTitle: "ACME Signal – CRM-systemet som håller koll på alla relationer",
    metaDescription:
      "Hantera kontakter, organisationer, affärer och uppgifter i ett snabbt och fokuserat CRM. Skicka offerter för signering direkt från affären.",
    eyebrow: "CRM för team som säljer med förtroende",
    title: "Varje relation, varje affär, en tydlig bild.",
    subtitle:
      "ACME Signal samlar dina kontakter, organisationer, säljtratt och uppgifter på ett ställe, så att ditt team alltid vet vem som ska kontaktas härnäst och varför.",
    primaryCta: "Börja gratis",
    secondaryCta: "Se hur det fungerar",
    note: "Inget kreditkort krävs. Igång på under tio minuter.",
    trustedBy: {
      one: "{count} team litar på oss",
      other: "{count} team världen över litar på oss",
    },
    stats: [
      { value: "38 %", label: "kortare säljcykel i genomsnitt" },
      { value: "10 min", label: "typisk installationstid" },
      { value: "99,95 %", label: "drifttid under de senaste 12 månaderna" },
    ],
    featuresTitle: "Allt ditt team behöver, inget det inte behöver",
    featuresSubtitle:
      "En fokuserad verktygslåda för relationer, från första hej till påskriven affär.",
    features: [
      {
        title: "Kontakter och organisationer",
        body: "Samla personer, företag och deras historik på ett ställe, med taggar, anteckningar och en komplett aktivitetstidslinje.",
      },
      {
        title: "Visuell säljtratt",
        body: "Dra affärer mellan stegen, se vad som riskerar att fastna och prognostisera intäkterna med säkerhet.",
      },
      {
        title: "Uppgifter som följer affären",
        body: "Missa aldrig en uppföljning. Uppgifterna är kopplade till de personer och affärer de hör till.",
      },
      {
        title: "Inbyggd e-post",
        body: "Write and send email from any record, and keep the whole conversation attached to it.",
      },
      {
        title: "Skicka för skylt",
        body: "Gör om en affär till en offert och samla in en juridiskt bindande signatur med några få klick.",
      },
      {
        title: "Rapporter du kan lita på",
        body: "Rapporter om säljtratt, aktivitet och vinstandel som uppdateras medan ditt team arbetar.",
      },
    ],
    stepsTitle: "Igång i tre steg",
    steps: [
      {
        title: "Importera dina data",
        body: "Hämta in kontakter och organisationer från ett kalkylblad eller börja från noll.",
      },
      {
        title: "Anpassa din säljtratt",
        body: "Namnge dina steg, bjud in ditt team och skapa de listor du arbetar utifrån.",
      },
      {
        title: "Avsluta med tydlighet",
        body: "Följ upp i tid, skicka offerter och se säljtratten röra sig.",
      },
    ],
    testimonial: {
      quote:
        "Vi ersatte tre verktyg med ACME Signal. Våra säljare litar äntligen på säljtratten, och det gör jag också.",
      name: "Maya Lindqvist",
      role: "Försäljningschef, Northwind Freight",
    },
    ctaTitle: "Redo att se din säljtratt tydligt?",
    ctaBody: "Skapa en arbetsyta på några minuter och bjud in ditt team när du är redo.",
  },
  features: {
    metaTitle: "Funktioner",
    metaDescription:
      "Kontakter, organisationer, säljtratt, uppgifter, e-post, e-signaturer och rapporter i ett enda CRM.",
    title: "En arbetsyta för hela kundresan",
    subtitle:
      "Från första samtalet till påskrivet avtal håller ACME Signal ditt team synkroniserat.",
    sections: [
      {
        title: "Kontakter och organisationer",
        body: "Ett enda sökbart register över varje person och företag du arbetar med.",
        bullets: [
          "Taggar, egna listor och sparade filter",
          "Anteckningar och en komplett aktivitetstidslinje",
          "Import och export med kalkylblad",
        ],
      },
      {
        title: "Säljtratt",
        body: "Se säljtrattens status med en blick och för affärer framåt med ett drag.",
        bullets: [
          "Konfigurerbara steg och affärsvärden",
          "Stegshistorik för varje affär",
          "Intäktsprognoser per steg",
        ],
      },
      {
        title: "Uppgifter och påminnelser",
        body: "Gör varje samtal till ett nästa steg och se till att det blir gjort.",
        bullets: [
          "Förfallodatum, ansvariga och prioriteringar",
          "Kopplade till personer, organisationer och affärer",
          "En inkorgsvy för det som ska göras idag",
        ],
      },
      {
        title: "E-post",
        body: "Skriv, skicka och följ upp e-post från den post den hör till.",
        bullets: [
          "Återanvändbara mallar",
          "Konversationer kopplade till kontakter",
          "Aviseringar när något behöver svar",
        ],
      },
      {
        title: "Skicka för signering",
        body: "Avsluta affärer snabbare med offerter som kan signeras från vilken enhet som helst.",
        bullets: [
          "Offertsidor med din egen profil",
          "Skrivna eller ritade signaturer",
          "En påskriven kopia sparas på affären",
        ],
      },
      {
        title: "Rapporter",
        body: "Svara på ledningens frågor utan att behöva exportera till ett kalkylblad.",
        bullets: [
          "Rapporter om säljtratt och vinstandel",
          "Aktivitet per teammedlem",
          "Egna rapporter som du kan spara och dela",
        ],
      },
    ],
    ctaTitle: "Se det med dina egna data",
    ctaBody: "Starta en gratis arbetsyta och importera dina första kontakter redan idag.",
  },
  pricing: {
    metaTitle: "Priser",
    metaDescription: "Enkel prissättning per användare. Börja gratis och uppgradera när ditt team växer.",
    title: "Enkel prissättnig som växer med ditt team",
    subtitle: "Börja gratis. Uppgradera när du behöver fler personer, mer historik eller mer kontroll.",
    perUserMonth: "per användare / månad",
    free: "Gratis",
    mostPopular: "Mest populär",
    billingNote: "Priserna är exklusive moms. Faktureras månadsvis, avsluta när du vill.",
    plans: [
      {
        id: "starter",
        name: "Starter",
        description: "För privatpersoner och mycket små team som vill få ordning.",
        features: [
          "Upp till 3 användare",
          "1 000 kontakter",
          "En säljtratt",
          "Support via communityn",
        ],
        cta: "Börja gratis",
      },
      {
        id: "team",
        name: "Team",
        description: "För växande säljteam som behöver arbeta tillsammans.",
        features: [
          "Obegränsat antal kontakter",
          "Flera säljtrattar",
          "E-post och mallar",
          "Skicka för signering",
          "Standardrapporter",
        ],
        cta: "Välj Team",
      },
      {
        id: "business",
        name: "Business",
        description: "För organisationer som behöver kontroll och insikt.",
        features: [
          "Allt i Team",
          "Egna rapporter",
          "Roller och behörigheter",
          "Enkel inloggning (SSO)",
          "Prioriterad support",
        ],
        cta: "Välj Business",
      },
    ],
    faqTitle: "Vanliga frågor",
    faq: [
      {
        q: "Kan jag testa ACME Signal innan jag betalar?",
        a: "Ja. Starter-planen är gratis för alltid, och du kan starta en provperiod på Team när som helst utan kreditkort.",
      },
      {
        q: "Hur fungerar faktureringen?",
        a: "Du betalar månadsvis för varje aktiv användare (från $12). Lägg till eller ta bort personer när du vill så justerar vi mellanskillnaden.",
      },
      {
        q: "Kan jag importera mina befintliga data?",
        a: "Absolut. Ladda upp ett kalkylblad med kontakter eller organisationer och koppla kolumnerna med några få klick.",
      },
      {
        q: "Erbjuder ni rabatt till ideella organisationer?",
        a: "Det gör vi. Kontakta oss så ordnar vi en rabatterad Team-plan åt er.",
      },
    ],
  },
  customers: {
    metaTitle: "Kundcase",
    metaDescription: "Läs hur säljteam använder ACME Signal för att hålla relationer och affärer i rörelse.",
    title: "Team som säljer med förtroende väljer ACME Signal",
    subtitle: "Några av sätten som våra kunder håller koll på varje relation.",
    teamsCount: {
      one: "{count} team använder ACME Signal varje dag",
      other: "{antal} team använder ACME Signal varje dag",
    },
    resultLabel: "Resultat",
    stories: [
      {
        company: "Northwind Freight",
        industry: "Logistik",
        quote:
          "Våra säljare brukade ha affärerna i huvudet och i kalkylblad. Nu är varje överlämning smidig och varje uppföljning sker i tid.",
        person: "Maya Lindqvist, försäljningschef",
        result: "38 %",
        resultText: "kortare säljcykel under de första sex månaderna",
      },
      {
        company: "Brightside Studio",
        industry: "Kreativ byrå",
        quote:
          "Förr tog det flera dagar innan offerter kom tillbaka påskrivna. Med ACME Signal skriver kunderna under samma eftermiddag.",
        person: "Tomasz Kowalski, managing partner",
        result: "3 gånger",
        resultText: "snabbare från offert till påskrivet avtal",
      },
      {
        company: "Fjord & Field",
        industry: "Mat och dryck",
        quote:
          "Det är det första CRM-systemet som hela mitt team faktiskt öppnar varje morgon. Det håller sig i bakgrunden och visar det som är viktigt.",
        person: "Elin Andersson, driftansvarig",
        result: "92 %",
        resultText: "av uppföljningsuppgifterna klarades i tid",
      },
    ],
  },
  security: {
    metaTitle: "Säkerhet",
    metaDescription: "Så skyddar ACME Signal dina kunddata.",
    title: "Dina kunddata förtjänar ett seriöst skydd",
    subtitle:
      "Säkerhet är en del av hur vi utformar, bygger och driver ACME Signal.",
    items: [
      {
        title: "Kryptering överallt",
        body: "Data krypteras under överföring med TLS 1.3 och i vila med AES-256.",
      },
      {
        title: "Åtkomst du styr",
        body: "Roller, behörigheter och enkel inloggning låter dig bestämma vem som ser vad.",
      },
      {
        title: "Driftas inom EU",
        body: "Kunddata lagras i europeiska datacenter med dagliga säkerhetskopior.",
      },
      {
        title: "Oberoende granskning",
        body: "Vi granskas varje år och genomför regelbundna penetrationstester av tredje part.",
      },
      {
        title: "Integritet från start",
        body: "Vi samlar bara in det vi behöver, och du kan exportera eller rad",
      },
      {
        title: "Pålitligt som standard",
        body: "Redundant infrastruktur och kontinuerlig övervakning håller ditt team igång.",
      },
    ],
    lastReview: "Senast granskad 12/04/2026",
    nextAudit: "Vår nästa granskning är planerad till {date}.",
    reportCta: "Begär vår säkerhetsrapport",
  },
  about: {
    metaTitle: "Om oss",
    metaDescription: "Vi bygger lugn, fokuserad programvara för team som bryr sig om sina kunder.",
    title: "Vi bygger programvara för människor som bryr sig om människor",
    subtitle:
      "ACME Signal föddes ur en enkel frustration: kundverktyg som gjorde arbetet svårare, inte enklare.",
    missionTitle: "Vårt uppdrag",
    mission:
      "Att ge varje team en tydlig och ärlig bild av sina kundrelationer, utan stök, onödigt merarbete eller lång inlärningstid.",
    valuesTitle: "Det vi värderar",
    values: [
      {
        title: "Tydlighet framför kluttrighet",
        body: "Varje vy ska besvara en fråga väl. Om en funktion inte förtjänar sin plats åker den ut.",
      },
      {
        title: "Kunden först",
        body: "Vi pratar med kunder varje vecka, och deras problem styr vår produktplan.",
      },
      {
        title: "Hållbar takt",
        body: "Bra produkter skapas av team som är utvilade, nyfikna och snälla mot varandra.",
      },
    ],
    timelineTitle: "Vår historia",
    timeline: [
      {
        year: "2021",
        title: "Idén",
        body: "Tre vänner skissar på ett enklare CRM på en whiteboard i Stockholm.",
      },
      {
        year: "2022",
        title: "De första kunderna",
        body: "ACME Signal lanseras i sluten beta med tolv säljteam.",
      },
      {
        year: "2024",
        title: "Skicka för signering",
        body: "Offerter och e-signaturer kommer och sluter cirkeln från lead till avtal.",
      },
      {
        year: "2026",
        title: "Växer i hela Europa",
        body: "Team i mer än trettio länder använder nu ACME Signal varje dag.",
      },
    ],
  },
  careers: {
    metaTitle: "Jobba hos oss",
    metaDescription: "Bli en del av ett litet, vänligt team som bygger ett CRM som folk faktiskt tycker om att använda.",
    title: "Hjälp oss bygga CRM-systemet som folk tycker om att använda",
    subtitle: "Vi är en litet, distansvänligt team med stora ambitioner och ett lugnt arbetssätt.",
    perksTitle: "Därför kommer du att trivas här",
    perks: [
      {
        title: "Flexibelt och distansvänligt",
        body: "Jobba hemifrån, från vårt kontor i Stockholm eller från ett fik. Din kalender är din.",
      },
      {
        title: "Utbildningsbudget",
        body: "Varje medarbetare får en årlig budget för böcker, kurser och konferenser.",
      },
      {
        title: "Generös ledighet",
        body: "Fem veckors semester, plus tid att ladda om efter stora lanseringar.",
      },
      {
        title: "Verkligt ansvar",
        body: "Små team, verkligt ansvar och en direktlinje till de som använder det du bygger.",
      },
    ],
    rolesTitle: "Lediga tjänster",
    roles: [
      { title: "Senior Full-Stack-utvecklare", location: "Distans (Europa)", type: "Heltid" },
      { title: "Produktdesigner", location: "Stockholm eller distans", type: "Heltid" },
      { title: "Customer Success Manager", location: "Warszawa eller distans", type: "Heltid" },
    ],
    apply: "Ansök via e-post",
    noRole: "Hittar du inte din roll? Skriv till oss ändå, vi vill gärna höra från dig.",
  },
  contact: {
    metaTitle: "Kontakt",
    metaDescription: "Prata med vårt säljteam, vår support eller vårt pressteam.",
    title: "Vi vill gärna höra från dig",
    subtitle: "Välj den kanal som passar, så återkommer en riktig människa till dig.",
    channels: [
      {
        title: "Försäljning",
        body: "Frågor om planer, priser eller en demo för ditt team.",
        value: "sales@acme-signal.example",
        href: "mailto:sales@acme-signal.example",
      },
      {
        title: "Support",
        body: "Hjälp med din arbetsyta, importer eller något som inte fungerar.",
        value: "support@acme-signal.example",
        href: "mailto:support@acme-signal.example",
      },
      {
        title: "Tryck",
        body: "Intervjuförfrågningar, varumärkesmaterial och pressförfrågningar.",
        value: "press@acme-signal.example",
        href: "mailto:press@acme-signal.example",
      },
      {
        title: "Säkerhet",
        body: "Rapportera en sårbarhet eller begär vår säkerhetsdokumentation.",
        value: "security@acme-signal.example",
        href: "mailto:security@acme-signal.example",
      },
    ],
    officeTitle: "Besök oss",
    office: "ACME Signal AB, Drottninggatan 1, 111 51 Stockholm, Sverige",
    hours: "Måndag till fredag, 9:00 AM–5:00 PM CET",
  },
  notFound: {
    title: "Sidan hittades inte",
    body: "Sidan du letar efter finns inte eller har flyttats.",
    cta: "Tillbaka till startsidan",
  },
};
