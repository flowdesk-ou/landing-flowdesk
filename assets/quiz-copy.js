/* ============================================================
   Flowdesk Business-Fit Quiz — bilingual content dataset
   ------------------------------------------------------------
   Pure content. All scoring/flow logic lives in quiz.js.
   Each question option carries `points`; the engine sums them,
   caps the total at 100 and maps it to a result tier.

   Max attainable: Q1 30 + Q2 20 + Q3 15 + Q4 25 + Q5 10 = 100.
   Q4 is multi-select (+5 per pick) and is capped at 25 in the engine.
   Q4 options also carry `solves` — the Flowdesk feature that
   addresses that bottleneck, echoed back on the result screen so
   the recommendation feels personal (identity over numbers).
   ============================================================ */
window.QUIZ_COPY = {
  // ---------- ESTONIAN ----------
  et: {
    langLabelOther: 'Eng',
    chrome: {
      cta: 'Alusta tasuta',
      ctaHref: 'https://app.flowdesk.ee/onboarding',
      nav: { features: 'Funktsionaalsus', pricing: 'Hinnakiri', about: 'Meist', menu: 'Menüü' },
      footerTagline: 'Broneeringud, töölehed, laoseis ja analüütika — kõik ühes kohas.',
      noscript: 'Testi läbimiseks palun luba brauseris JavaScript.'
    },

    // Step 1 — the "hook" / intro screen
    intro: {
      eyebrow: 'Ärisobivuse test · 1 minut',
      title: 'Kas Flowdesk sobib Sinu ettevõttele?',
      subtitle: 'Vasta 5 kiirele küsimusele ja näe kohe, kui hästi Flowdesk katab Sinu töökoja või teenusettevõtte vajadused.',
      bullets: [
        '5 kiiret valikvastust — pikki tekstivälju pole',
        'Kohene sobivusprotsent ja personaalne soovitus',
        'Tasuta, ilma kohustusteta'
      ],
      trust: 'Ehitatud Eesti töökodadele ja teenusettevõtetele.',
      start: 'Alusta testi',
      startMeta: 'Võtab ~1 minuti'
    },

    // Progress + navigation
    of: 'Küsimus',
    nav: { back: 'Tagasi', next: 'Edasi', multiHint: 'Vali kõik, mis kehtivad' },

    // Step 2 — the five questions
    questions: [
      {
        id: 'valdkond',
        title: 'Mis on Sinu ettevõtte peamine tegevusvaldkond?',
        hint: 'Flowdesk on ehitatud spetsiaalselt teenindusele.',
        type: 'single',
        options: [
          { id: 'remont', label: 'Remont, hooldus, paigaldus', note: 'nt autotöökoda, seadmete hooldus', points: 30 },
          { id: 'rent', label: 'Toote- või seadmerent', points: 25 },
          { id: 'jaemyyk', label: 'Jaemüük koos teenindusega', note: 'nt rattapood, arvutipood', points: 25 },
          { id: 'tootmine', label: 'Klassikaline/suurtootmine või ehitus', note: 'Võib vajada suuremat MES/ERP süsteemi', points: 5 },
          { id: 'ekaubandus', label: 'Puhas e-kaubandus või kontoriteenused', note: 'nt raamatupidamine jms', points: 0 }
        ]
      },
      {
        id: 'haldus',
        title: 'Kuidas te praegu igapäevaseid töid, kliente ja ladu haldate?',
        hint: 'Siin otsime „valu", mida Flowdesk lahendab — andmete killustatust.',
        type: 'single',
        options: [
          { id: 'paber', label: 'Paberil, Excelis, valgel tahvlil või peast', note: 'Kõige suurem potentsiaal digitaliseerimiseks', points: 20 },
          { id: 'mitu', label: 'Mitme erineva programmiga, mis omavahel ei suhtle', points: 20 },
          { id: 'vana', label: 'Spetsiaalse, kuid vananenud või keerulise tarkvaraga', points: 10 },
          { id: 'erp', label: 'Kaasaegse ERP-iga (nt Business Central, SAP) ja oleme rahul', points: 0 }
        ]
      },
      {
        id: 'tootajad',
        title: 'Mitu töötajat (tarkvara kasutajat) teil igapäevaselt on?',
        hint: 'Flowdesk on loodud VKE-dele — väikese ja keskmise suurusega ettevõtetele.',
        type: 'single',
        options: [
          { id: '1-3', label: '1–3', note: 'Väikeettevõte, vajab kohest lihtsust', points: 10 },
          { id: '4-15', label: '4–15', note: 'Tüüpiline Flowdeski sihtklient', points: 15 },
          { id: '16-50', label: '16–50', note: 'Skaleeruv ettevõte, kus reaalajas info on elupäästja', points: 15 },
          { id: '50+', label: '50+', note: 'Võib sobida, aga sageli on vaja juba keerukamaid lahendusi', points: 5 }
        ]
      },
      {
        id: 'pudelikaelad',
        title: 'Millised on Sinu ettevõtte suurimad igapäevased pudelikaelad?',
        hint: 'Vali kõik, mis kehtivad — iga valik lisab sobivust.',
        type: 'multi',
        options: [
          { id: 'kliendiinfo', label: 'Kliendiinfo ja tööde ajalugu ei ole ühest kohast kättesaadav', points: 5, solves: 'Kliendikaardid ja tööde ajalugu ühes vaates' },
          { id: 'arveldamine', label: 'Arveldamine võtab kaua, ununeb või tuleb teha käsitööna teises programmis', points: 5, solves: 'Arved otse töölehelt, paari klikiga' },
          { id: 'laoseis', label: 'Laoseis ei vasta tegelikkusele, inventuur on piin', points: 5, solves: 'Reaalajas laoseis ja lihtsam inventuur' },
          { id: 'ylevaade', label: 'Puudub visuaalne ülevaade, millises staadiumis töö on', points: 5, solves: 'Kanban-töölaud näitab iga töö staadiumit' },
          { id: 'topelt', label: 'Andmete mitmekordne sisestamine tekitab vigu ja raiskab aega', points: 5, solves: 'Andmed sisestad korra — edasi liiguvad ise' },
          { id: 'analuutika', label: 'Ei ole reaalajas analüütikat käibe ega tiimi koormuse kohta', points: 5, solves: 'Reaalajas analüütika käibe ja koormuse kohta' }
        ]
      },
      {
        id: 'oluline',
        title: 'Mis on Sinu jaoks uue tarkvara juures kõige olulisem?',
        hint: '',
        type: 'single',
        options: [
          { id: 'lihtsus', label: 'Lihtsus ja kiirus', note: 'ei mingit IT-projekti ega nädalasi koolitusi', points: 10 },
          { id: 'seadmed', label: 'Kasutatavus igas seadmes — piisab brauserist', note: 'mobiil, tahvel, arvuti', points: 10 },
          { id: 'hind', label: 'Fikseeritud hind ja läbipaistvus', note: 'pole varjatud tasusid', points: 10 },
          { id: 'ratsep', label: 'Erisoovideni kohandatav keerukas rätsepalahendus', note: 'Flowdesk on pigem valmistoode', points: 0 }
        ]
      }
    ],

    // Step 3 — analysing + lead-capture gate
    gate: {
      analyzing: 'Analüüsime Sinu vastuseid…',
      ready: 'Sinu sobivusprofiil on valmis!',
      lead: 'Sisesta oma andmed ja näe tulemust ning personaalset soovitust:',
      name: 'Nimi',
      email: 'E-posti aadress',
      company: 'Ettevõtte nimi',
      phone: 'Telefon',
      optional: 'valikuline',
      emailError: 'Palun sisesta korrektne e-posti aadress',
      submit: 'Näita mu tulemust',
      privacy: 'Me ei jaga Sinu andmeid kolmandate osapooltega. Ei rämpsposti.'
    },

    // Step 4 — result screens keyed by tier
    results: {
      perfect: {
        badge: 'Ideaalne sobivus',
        heading: 'Flowdesk sobib Sinu ettevõttele',
        body: 'Sinu tööprotsessid ja pudelikaelad on täpselt need, mille lahendamiseks Flowdesk on ehitatud. Sa ei vaja rasket IT-projekti — vaid lihtsat lahendust, mille saad käima minutitega.',
        primary: 'Alusta 14 päeva tasuta',
        primaryHref: 'https://app.flowdesk.ee/onboarding',
        secondary: 'Vaata funktsionaalsust',
        secondaryHref: './features.html'
      },
      strong: {
        badge: 'Tugev potentsiaal',
        heading: 'Flowdesk katab suurema osa Sinu vajadustest',
        body: 'Kanban-töölaud ja arveldamine katavad enamiku Sinu vajadustest, kuigi mõned spetsiifilisemad ootused võivad nõuda tööprotsessi kerget kohandamist. Oleme digitaliseerinud mitmeid sarnaseid ettevõtteid — võtame Sinuga ühendust, et leida parim lahendus.',
        primary: 'Proovi 14 päeva tasuta',
        primaryHref: 'https://app.flowdesk.ee/onboarding',
        secondary: 'Vaata funktsionaalsust',
        secondaryHref: './features.html'
      },
      weak: {
        badge: 'Nõrk sobivus',
        heading: 'Tõenäoliselt vajad teistsugust lahendust',
        body: 'Tundub, et Sinu ettevõtte struktuur või vajadused (nt raske tootmine või spetsiifiline rätseplahendus) nõuavad keerukamat ERP-süsteemi, mitte teenindusele suunatud lihtsat töölauda. See on täiesti okei — aitan Sul leida õige suuna ja võtan Sinuga ühendust, et koos parim lahendus üles leida.',
        primary: 'Broneeri tasuta konsultatsioon',
        primaryHref: 'mailto:info@flowdesk.ee?subject=Sobivustest%20%E2%80%94%20ERP%20konsultatsioon',
        secondary: null,
        secondaryHref: null
      },
      solvesIntro: 'Flowdesk lahendab just need pudelikaelad, mille Sa välja tõid:',
      fitLabel: 'sobivus',
      restart: 'Tee test uuesti'
    }
  },

  // ---------- ENGLISH ----------
  en: {
    langLabelOther: 'Est',
    chrome: {
      cta: 'Start free',
      ctaHref: 'https://flowdesk.ee/en/onboarding',
      nav: { features: 'Features', pricing: 'Pricing', about: 'About', menu: 'Menu' },
      footerTagline: 'Bookings, work orders, inventory and analytics — all in one place.',
      noscript: 'Please enable JavaScript to take the test.'
    },

    intro: {
      eyebrow: 'Business-fit test · 1 minute',
      title: 'Is Flowdesk a fit for your business?',
      subtitle: 'Answer 5 quick questions and see instantly how well Flowdesk covers your workshop or service business.',
      bullets: [
        '5 quick multiple-choice questions — no long text fields',
        'Instant fit score and a personal recommendation',
        'Free, no commitment'
      ],
      trust: 'Built for workshops and service businesses.',
      start: 'Start the test',
      startMeta: 'Takes ~1 minute'
    },

    of: 'Question',
    nav: { back: 'Back', next: 'Next', multiHint: 'Select all that apply' },

    questions: [
      {
        id: 'valdkond',
        title: 'What is your company’s main line of business?',
        hint: 'Flowdesk is built specifically for service businesses.',
        type: 'single',
        options: [
          { id: 'remont', label: 'Repair, maintenance, installation', note: 'e.g. auto shop, equipment servicing', points: 30 },
          { id: 'rent', label: 'Product or equipment rental', points: 25 },
          { id: 'jaemyyk', label: 'Retail combined with service', note: 'e.g. bike shop, computer shop', points: 25 },
          { id: 'tootmine', label: 'Classic/large-scale manufacturing or construction', note: 'May need a larger MES/ERP system', points: 5 },
          { id: 'ekaubandus', label: 'Pure e-commerce or office services', note: 'e.g. accounting', points: 0 }
        ]
      },
      {
        id: 'haldus',
        title: 'How do you currently manage daily jobs, clients and inventory?',
        hint: 'Here we look for the “pain” Flowdesk solves — fragmented data.',
        type: 'single',
        options: [
          { id: 'paber', label: 'On paper, in Excel, on a whiteboard or in our heads', note: 'The biggest potential for digitalisation', points: 20 },
          { id: 'mitu', label: 'Several separate programs that don’t talk to each other', points: 20 },
          { id: 'vana', label: 'Dedicated but outdated or complicated software', points: 10 },
          { id: 'erp', label: 'A modern ERP (e.g. Business Central, SAP) and we’re happy', points: 0 }
        ]
      },
      {
        id: 'tootajad',
        title: 'How many employees (software users) do you have day to day?',
        hint: 'Flowdesk is built for SMEs — small and medium-sized businesses.',
        type: 'single',
        options: [
          { id: '1-3', label: '1–3', note: 'Small business, needs instant simplicity', points: 10 },
          { id: '4-15', label: '4–15', note: 'Typical Flowdesk customer', points: 15 },
          { id: '16-50', label: '16–50', note: 'Scaling company where real-time info is a lifesaver', points: 15 },
          { id: '50+', label: '50+', note: 'Can fit, but often needs more complex setups', points: 5 }
        ]
      },
      {
        id: 'pudelikaelad',
        title: 'What are your company’s biggest daily bottlenecks?',
        hint: 'Select all that apply — each one adds to your fit.',
        type: 'multi',
        options: [
          { id: 'kliendiinfo', label: 'Client info and job history aren’t available from one place', points: 5, solves: 'Client cards and job history in one view' },
          { id: 'arveldamine', label: 'Invoicing takes too long, gets forgotten or is done by hand elsewhere', points: 5, solves: 'Invoices straight from the work order, in a few clicks' },
          { id: 'laoseis', label: 'Stock levels don’t match reality, stocktaking is painful', points: 5, solves: 'Real-time stock levels and easier stocktaking' },
          { id: 'ylevaade', label: 'No visual overview of what stage each job is in', points: 5, solves: 'A Kanban board shows every job’s stage' },
          { id: 'topelt', label: 'Entering data multiple times causes errors and wastes time', points: 5, solves: 'Enter data once — it flows onward by itself' },
          { id: 'analuutika', label: 'No real-time analytics on revenue or team workload', points: 5, solves: 'Real-time analytics on revenue and workload' }
        ]
      },
      {
        id: 'oluline',
        title: 'What matters most to you in new software?',
        hint: '',
        type: 'single',
        options: [
          { id: 'lihtsus', label: 'Simplicity and speed', note: 'no separate IT project or weeks of training', points: 10 },
          { id: 'seadmed', label: 'Works on any device — just a browser', note: 'mobile, tablet, desktop', points: 10 },
          { id: 'hind', label: 'Fixed price and transparency', note: 'no hidden fees', points: 10 },
          { id: 'ratsep', label: 'A complex, fully custom-tailored solution', note: 'Flowdesk is more of a ready-made product', points: 0 }
        ]
      }
    ],

    gate: {
      analyzing: 'Analysing your answers…',
      ready: 'Your fit profile is ready!',
      lead: 'Enter your details to see the result and a personal recommendation:',
      name: 'Name',
      email: 'Email address',
      company: 'Company name',
      phone: 'Phone',
      optional: 'optional',
      emailError: 'Please enter a valid email address',
      submit: 'Show my result',
      privacy: 'We never share your data with third parties. No spam.'
    },

    results: {
      perfect: {
        badge: 'Perfect fit',
        heading: 'Flowdesk is a great match for your business',
        body: 'Your workflows and bottlenecks are exactly what Flowdesk was built to solve. You don’t need a heavy IT project — just a simple solution you can get running in minutes.',
        primary: 'Start 14 days free',
        primaryHref: 'https://flowdesk.ee/en/onboarding',
        secondary: 'See the features',
        secondaryHref: './features.html'
      },
      strong: {
        badge: 'Strong potential',
        heading: 'Flowdesk covers most of your needs',
        body: 'The Kanban board and invoicing cover most of what you need, though a few more specific expectations may call for light workflow adjustments. We’ve digitalised many similar businesses — we’ll get in touch to find the best setup for you.',
        primary: 'Try 14 days free',
        primaryHref: 'https://flowdesk.ee/en/onboarding',
        secondary: 'See the features',
        secondaryHref: './features.html'
      },
      weak: {
        badge: 'Weak fit',
        heading: 'You likely need a different kind of solution',
        body: 'It looks like your company’s structure or needs (e.g. heavy manufacturing or a specific custom build) call for a more complex ERP system rather than a simple service-focused board. That’s completely fine — I’ll help you find the right direction and get in touch to figure out the best solution together.',
        primary: 'Book a free consultation',
        primaryHref: 'mailto:info@flowdesk.ee?subject=Business-fit%20test%20%E2%80%94%20ERP%20consultation',
        secondary: null,
        secondaryHref: null
      },
      solvesIntro: 'Flowdesk tackles exactly the bottlenecks you flagged:',
      fitLabel: 'fit',
      restart: 'Retake the test'
    }
  }
};
