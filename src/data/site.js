/**
 * Single source of truth for the whole site.
 *
 * Everything that appears in both languages lives here, so you never have to
 * remember to edit two files. Each translatable value is an object shaped
 * { lt: "...", en: "..." } and is read through the t() helper below.
 *
 * To add a project: append an object to `projects`. Nothing else needs changing —
 * the home page grid and the case study pages are both generated from this array.
 */

export const LANGS = ['lt', 'en'];
export const DEFAULT_LANG = 'lt';

/** Your details. Change these once and they update everywhere. */
export const person = {
  name: 'Kostas Bizevičius',
  email: 'kbizevicius@gmail.com',
  phone: '+370 600 53758',
  phoneHref: '+37060053758',
  github: 'https://github.com/Bizuunas',
  linkedin: 'https://www.linkedin.com/in/kostas-bizevicius-4972342b4',
  location: { lt: 'Vilnius, Lietuva', en: 'Vilnius, Lithuania' },
  role: { lt: 'Front-end / full-stack kūrėjas', en: 'Front-end / full-stack developer' },
  /**
   * Where the contact form posts. This is the FormSubmit alias for
   * kbizevicius@gmail.com — it behaves identically but keeps the address out of
   * the page source. See CONTACT-FORM.md.
   */
  formAction: 'https://formsubmit.co/2d623b0861b4357cfa792243eaea4605',
  /** Put your exported CV PDF at public/files/ and update the filename here. */
  cvFile: 'files/Kostas-Bizevicius-CV.pdf',
};

/** UI strings. Keys are grouped loosely by where they appear. */
export const ui = {
  'nav.work': { lt: 'Darbai', en: 'Work' },
  'nav.about': { lt: 'Apie mane', en: 'About' },
  'nav.contact': { lt: 'Kontaktai', en: 'Contact' },
  'nav.menu': { lt: 'Meniu', en: 'Menu' },
  'nav.close': { lt: 'Uždaryti meniu', en: 'Close menu' },

  'hero.kicker': { lt: 'Vilnius', en: 'Vilnius' },
  'hero.title': {
    lt: 'Kuriu ir paleidžiu tikrus tinklalapius.',
    en: 'I build and ship real websites.',
  },
  'hero.lede': {
    lt: 'Kuriu ir prižiūriu verslo tinklalapius Vilniuje — nuo struktūros ir kodo iki struktūrinių duomenų, dvikalbio maršrutizavimo ir konversijų sekimo. Du iš jų veikia internete šiandien.',
    en: 'I design, build and maintain business websites in Vilnius — from structure and markup through structured data, bilingual routing and conversion tracking. Two of them are live today.',
  },
  'hero.cta': { lt: 'Peržiūrėti darbus', en: 'See the work' },
  'hero.cv': { lt: 'Atsisiųsti CV', en: 'Download CV' },

  'work.heading': { lt: 'Darbai', en: 'Work' },
  'work.lede': {
    lt: 'Keturi projektai. Du iš jų veikia internete šiandien.',
    en: 'Four projects. Two of them are live on the internet today.',
  },
  'work.readCase': { lt: 'Skaityti apie projektą', en: 'Read the case study' },
  'work.visit': { lt: 'Atidaryti svetainę', en: 'Visit the site' },
  'work.live': { lt: 'Veikia', en: 'Live' },

  'about.heading': { lt: 'Apie mane', en: 'About' },
  'about.body': {
    lt: 'Baigiau 492 valandų full-stack JavaScript kursą Vilnius Coding School, atlikau praktiką NordVPN, kur perkėliau ir sukūriau kelis šimtus puslapių su Storyblok ir WordPress, o vėliau devynis mėnesius skaitmeninėje agentūroje vedžiau klientų projektus nuo užduoties iki perdavimo. Studijuoju multimediją ir kompiuterinį dizainą Vilnius Tech ir nuolat kuriu savo projektus.',
    en: 'I completed a 492-hour full-stack JavaScript course at Vilnius Coding School, interned at NordVPN migrating and building several hundred pages across Storyblok and WordPress, then spent nine months at a digital agency running client web projects from brief to sign-off. I study Multimedia and Computer Design at Vilnius Tech and keep building projects of my own.',
  },
  'about.skills': { lt: 'Technologijos', en: 'Technologies' },

  'contact.heading': { lt: 'Susisiekime', en: 'Get in touch' },
  'contact.lede': {
    lt: 'Turite projektą, klausimą ar norite pasitarti? Parašykite — atsakau per parą.',
    en: 'Have a project, a question, or just want to talk it through? Write to me — I reply within a day.',
  },
  'form.name': { lt: 'Vardas', en: 'Name' },
  'form.email': { lt: 'El. paštas', en: 'Email' },
  'form.message': { lt: 'Žinutė', en: 'Message' },
  'form.send': { lt: 'Siųsti', en: 'Send' },

  'thanks.title': { lt: 'Ačiū', en: 'Thank you' },
  'thanks.body': {
    lt: 'Žinutė išsiųsta. Atsakysiu per parą.',
    en: 'Your message is on its way. I will reply within a day.',
  },
  'thanks.back': { lt: 'Grįžti į pradžią', en: 'Back to home' },

  'case.role': { lt: 'Mano vaidmuo', en: 'My role' },
  'case.stack': { lt: 'Technologijos', en: 'Stack' },
  'case.brief': { lt: 'Užduotis', en: 'The brief' },
  'case.decisions': { lt: 'Sprendimai', en: 'What I decided, and why' },
  'case.next': { lt: 'Ką keisčiau', en: "What I'd change" },
  'case.gallery': { lt: 'Ekrano nuotraukos', en: 'Screenshots' },
  'case.back': { lt: 'Visi darbai', en: 'All work' },

  '404.title': { lt: 'Puslapis nerastas', en: 'Page not found' },
  '404.body': {
    lt: 'Tokio puslapio nėra. Galbūt pasikeitė adresas.',
    en: 'There is nothing at this address. The link may have changed.',
  },

};

/** The skills shown in the About section. */
export const skills = [
  'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'SaSS', 'React', 'Astro', 'Tailwind CSS',
  'Node.js', 'Express', 'MongoDB', 'Git', 'Storyblok', 'WordPress', 'Godot / GDScript',
];

/**
 * The projects.
 *
 * `slug` is used for the URL in both languages: /projektai/<slug>/ and /en/projects/<slug>/
 * `live` is the public URL, or null if the project is not deployed.
 */
export const projects = [
  {
    slug: 'odontologas-vilniuje',
    live: 'https://odontologas-vilniuje.lt',
    year: '2026',
    title: { lt: 'Odontologas Vilniuje', en: 'Odontologas Vilniuje' },
    summary: {
      lt: 'Šešiolikos puslapių odontologijos kabineto svetainė: paslaugos, kainos, straipsniai ir užklausų forma. Sukurta matomumui paieškoje ir užklausoms rinkti.',
      en: 'A 16-page site for a dental practice: services, pricing, articles and an enquiry form. Built for search visibility and lead capture.',
    },
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Schema.org', 'Google Ads', 'Formspree'],
    role: {
      lt: 'Visa svetainė: struktūra, dizainas, kodas, turinys ir paleidimas.',
      en: 'The whole site: structure, design, code, content and launch.',
    },
    brief: {
      lt: 'Odontologijos kabinetui Vilniuje reikėjo svetainės, kurią žmonės rastų per Google ir iš kurios galėtų iš karto užsiregistruoti. Svarbiausia buvo matomumas paieškoje ir aiškus kelias iki skambučio.',
      en: 'A dental practice in Vilnius needed a site people could find on Google and book from immediately. Search visibility and a clear path to a phone call mattered more than anything else.',
    },
    decisions: {
      lt: [
        'Jokio karkaso. Šešiolika statinių puslapių be build žingsnio — greičiau kraunasi, lengviau prižiūrėti, nėra ko sugesti.',
        'Schema.org „Dentist“ struktūriniai duomenys, kanoniniai adresai, sitemap.xml ir robots.txt — kad Google suprastų, kas tai per įstaiga, kur ji yra ir kokias paslaugas teikia.',
        'Google Ads konversijų sekimas su verte eurais, kad klientas matytų, kiek kainuoja viena užklausa.',
        'Formspree vietoj savo backend — nereikia serverio, nereikia saugoti duomenų, forma veikia iš statinio hostingo.',
        'Daugiakalbis turinys per savo JavaScript vertimų sluoksnį, o ne per atskirus puslapius kiekvienai kalbai.',
      ],
      en: [
        'No framework. Sixteen static pages with no build step — faster to load, easier to maintain, less to break.',
        'Schema.org Dentist structured data, canonical URLs, sitemap.xml and robots.txt, so Google understands what the practice is, where it is and what it offers.',
        'Google Ads conversion tracking with EUR values, so the client can see what one enquiry actually costs.',
        'Formspree instead of my own backend — no server to run, no data to store, and the form works from static hosting.',
        'Multi-language content through a custom JavaScript translation layer rather than duplicate pages per language.',
      ],
    },
    next: {
      lt: [
        'Paveikslėliai. Keli hero paveikslėliai sveria 8–13 MB — tai didžiausia šios svetainės problema. Konvertuoju į WebP tikraisiais matmenimis ir pridedu loading="lazy" žemiau pirmo ekrano.',
        'Vertimų failas išaugo iki beveik 200 KB. Kitą kartą skaidyčiau pagal puslapį ir kraučiau tik tai, ko reikia.',
        'Pereičiau nuo rankinio puslapių dubliavimo prie šablonų — šešiolika puslapių dalijasi beveik ta pačia struktūra.',
      ],
      en: [
        'The images. Several hero images weigh 8–13 MB, which is this site\'s biggest flaw. I am converting them to WebP at display dimensions and adding loading="lazy" below the fold.',
        'The translations file grew to nearly 200 KB. Next time I would split it per page and load only what is needed.',
        'I would move from hand-duplicated pages to templates — sixteen pages share almost the same structure.',
      ],
    },
  },
  {
    slug: 'vila-tola',
    live: 'https://vilatola.lt',
    year: '2026',
    title: { lt: 'Vila Tola', en: 'Vila Tola' },
    summary: {
      lt: 'Dvikalb\u0117 poilsio nam\u0173 netoli Vilniaus svetain\u0117. Veikian\u010di\u0105 versij\u0105 perkuriu i\u0161 naujo su Astro, turinio kolekcijomis ir savos gamybos kain\u0173 skai\u010diuokle.',
      en: 'A bilingual site for a holiday house near Vilnius. I am rebuilding the live version on Astro, with content collections and a pricing calculator written from scratch.',
    },
    stack: ['Astro', 'TypeScript', 'Tailwind CSS', 'Zod', 'Intl API'],
    role: {
      lt: 'Visa svetain\u0117: strukt\u016bra, dizainas, kodas ir paleidimas.',
      en: 'The whole site: structure, design, code and launch.',
    },
    brief: {
      lt: '\u0160irvint\u0173 rajone esantiems poilsio namams reik\u0117jo svetain\u0117s, kurioje nuomininkas i\u0161 karto matyt\u0173, kiek \u017emoni\u0173 telpa, kas yra viduje ir kiek kainuos b\u016btent jo datos \u2014 lietuvi\u0161kai ir angli\u0161kai. Pirmoji versija buvo statinis HTML; antroji perra\u0161oma nuo nulio.',
      en: 'A holiday house in the \u0160irvintai district needed a site where a visitor sees immediately how many people fit, what is inside, and what their specific dates will cost \u2014 in Lithuanian and in English. The first version was static HTML; the second is being rewritten from scratch.',
    },
    decisions: {
      lt: [
        'Turinys gyvena ne \u0161ablonuose, o dviejuose JSON failuose (lt ir en), kraunamuose per Astro turinio kolekcijas. Puslapio \u0161ablonas vienas, kalbos dvi.',
        'Abu JSON failai patikrinami pagal t\u0105 pat\u012f Zod schem\u0105. Jei viena kalba pamir\u0161tas laukas, build\u0027as l\u016b\u017eta \u2014 vietoj to, kad svetain\u0117 tyliai i\u0161eit\u0173 su tu\u0161\u010dia vieta.',
        'TypeScript tipai i\u0161vedami tiesiai i\u0161 schemos su z.infer, tod\u0117l turinio forma ir kodas negali i\u0161sider\u0117ti.',
        'Kain\u0173 skai\u010diuokl\u0117 para\u0161yta ranka: savas kalendorius, dat\u0173 ruo\u017eo pasirinkimas, savaitgalio ir darbo dien\u0173 nakt\u0173 atskyrimas, pakopin\u0117s kainos 1, 2 ir 3+ naktims, vienas arba abu namai.',
        'Datos, savait\u0117s dienos ir valiuta formatuojamos per Intl.DateTimeFormat pagal kalb\u0105 \u2014 lietuvi\u0161kai „400 \u20ac", angli\u0161kai „\u20ac400".',
        'Astro i18n konfig\u016bracija vietoj savo mar\u0161rutizavimo \u2014 ma\u017eiau kodo, kur\u012f gali sugadinti.',
      ],
      en: [
        'Content lives in two JSON files (lt and en) loaded through Astro content collections, not inside the templates. One page template, two languages.',
        'Both JSON files are validated against the same Zod schema. Miss a field in one language and the build fails, instead of the site quietly shipping with a gap.',
        'TypeScript types are inferred straight from that schema with z.infer, so the content shape and the code cannot drift apart.',
        'The pricing calculator is written by hand: a custom calendar, date-range selection, weekend and weekday nights counted separately, tiered rates for 1, 2 and 3+ nights, and one house or both.',
        'Dates, weekday names and currency are formatted through Intl.DateTimeFormat per locale \u2014 "400 \u20ac" in Lithuanian, "\u20ac400" in English.',
        'Astro\u2019s own i18n config rather than hand-rolled routing \u2014 less of my own code to get wrong.',
      ],
    },
    next: {
      lt: [
        'Paleisti nauj\u0105 versij\u0105. Ji beveik baigta, bet vilatola.lt vis dar rodo sen\u0105j\u0105 \u2014 tai svarbiausias darbas s\u0105ra\u0161e.',
        'Prid\u0117ti Schema.org LodgingBusiness duomenis: adres\u0105, talp\u0105 ir kainas.',
        'Galerij\u0105 konvertuoti \u012f WebP su loading="lazy" \u2014 28 nuotraukos yra daug pirmam u\u017ekrovimui.',
        'Prid\u0117ti u\u017eklaus\u0173 form\u0105, kad u\u017esakymai ateit\u0173 ir ne darbo valandomis.',
      ],
      en: [
        'Ship it. The rebuild is nearly done, but vilatola.lt still serves the old version \u2014 that is the most important item on this list.',
        'Add Schema.org LodgingBusiness data: address, capacity and pricing.',
        'Convert the gallery to WebP with loading="lazy" \u2014 28 photos is a lot for a first load.',
        'Add an enquiry form so bookings can arrive outside working hours.',
      ],
    },
  },
  {
    slug: 'praktiku-portalas',
    live: null, // PHP + MySQL – GitHub Pages jo paleisti negali; pristatomas ekrano nuotraukomis
    year: '2026',
    title: { lt: 'Studentų praktikų portalas', en: 'Student internship portal' },
    summary: {
      lt: 'Kursinis darbas: praktikų ir darbo skelbimų portalas su trimis rolėmis. Įmonės skelbia pasiūlymus, studentai teikia paraiškas su CV, o visa atranka – nuo paraiškos iki pokalbio ir sprendimo – vyksta sistemoje.',
      en: 'A university coursework project: an internship and job board with three roles. Companies post openings, students apply with a CV, and the whole selection process – from application to interview to decision – happens inside the system.',
    },
    stack: ['PHP 8', 'MySQL', 'PDO', 'MVC', 'HTML5', 'CSS3', 'JavaScript'],
    role: {
      lt: 'Kursinis darbas dviese: duomenų bazės projektas, PHP architektūra ir funkcionalumas. Dalis kodo parašyta su AI (Claude) pagalba – tai nurodyta ir projekto dokumentacijoje.',
      en: 'Pair coursework: database design, PHP architecture and features. Part of the code was written with AI assistance (Claude), which is stated in the project documentation too.',
    },
    brief: {
      lt: 'Reikėjo sukurti PHP ir duomenų bazėmis pagrįstą sistemą, atitinkančią kursinio darbo apimtį. Pasirinkome portalą, kuriame studentai randa praktikas, o įmonės – kandidatus: trys rolės (administratorius, įmonė, studentas), paraiškų eiga su būsenomis ir viskas, kas aplink ją – CV, žinutės, pokalbiai, atsiliepimai, statistika.',
      en: 'The task was a PHP and database-driven system sized for a coursework project. We chose a portal where students find internships and companies find candidates: three roles (admin, company, student), an application workflow with states, and everything around it – CVs, messages, interviews, reviews, statistics.',
    },
    gallery: [
      { src: 'img/praktikos-portalas/pradzia.webp', w: 1400, h: 896,
        alt: { lt: 'Pradžios puslapis su paieška ir naujausiais skelbimais', en: 'Home page with search and the latest openings' } },
      { src: 'img/praktikos-portalas/skelbimai.webp', w: 1400, h: 896,
        alt: { lt: 'Skelbimų sąrašas su filtrais pagal tipą, sritį, darbo pobūdį ir miestą', en: 'Job list with filters by type, field, work mode and city' } },
      { src: 'img/praktikos-portalas/studento-paskyra.webp', w: 1400, h: 1417,
        alt: { lt: 'Studento paskyra: rekomendacijos pagal įgūdžius ir paraiškos su pokalbio laiku', en: 'Student dashboard: skill-based recommendations and applications with interview time' } },
      { src: 'img/praktikos-portalas/skelbimas.webp', w: 1400, h: 896,
        alt: { lt: 'Skelbimo puslapis su įmonės įvertinimu ir paraiškos forma', en: 'Job page with the company rating and the application form' } },
      { src: 'img/praktikos-portalas/imones-paraiskos.webp', w: 1400, h: 896,
        alt: { lt: 'Įmonės paraiškų peržiūra: būsenų keitimas ir pokalbio paskyrimas', en: 'Company view of applications: changing status and scheduling an interview' } },
      { src: 'img/praktikos-portalas/zinutes.webp', w: 1400, h: 896,
        alt: { lt: 'Studento ir įmonės susirašinėjimas vienos paraiškos ribose', en: 'Student–company conversation scoped to one application' } },
      { src: 'img/praktikos-portalas/statistika.webp', w: 1400, h: 1542,
        alt: { lt: 'Administratoriaus statistika: paraiškų dinamika, būsenos, sritys ir įmonės', en: 'Admin statistics: applications over time, by status, by field and by company' } },
    ],
    decisions: {
      lt: [
        'Grynas PHP be karkaso, bet su MVC struktūra: vienas įėjimo taškas, savas maršrutizatorius, kontroleriai, modeliai ir rodiniai. Taip matosi, kaip užklausa keliauja nuo URL iki SQL ir atgal.',
        '14 lentelių duomenų bazė su užsienio raktais ir „daug su daug“ ryšiais (studentai–įgūdžiai, skelbimai–įgūdžiai, studentai–skelbimai per paraiškas).',
        'Paraiškų būsenos keičiasi tik leistinais perėjimais (pateikta → peržiūrėta → pokalbis → priimta, arba atmesta), o kiekvienas pakeitimas įrašomas į istoriją toje pačioje transakcijoje.',
        'Taisyklės laikomos ir duomenų bazėje, ne tik PHP: UNIQUE (job_id, student_id) neleidžia dvigubų paraiškų net jei dvi užklausos ateina vienu metu.',
        'Saugumas nuo pradžių: PDO paruošti sakiniai, password_hash (bcrypt), CSRF žetonai visose formose, XSS apsauga išvedant duomenis, sesijos tikrinimas kiekvienoje užklausoje.',
        'Kiekvienas įmonės veiksmas tikrina nuosavybę (WHERE id = ? AND company_id = ?), todėl viena įmonė negali keisti kitos skelbimų pakeitusi ID adreso juostoje.',
        'CV tikrinamas pagal tikrą failo turinį, ne plėtinį, ir saugomas už viešo aplanko ribų – atsisiųsti jį gali tik įmonė, kuriai studentas pateikė paraišką.',
        'Rekomendacijos – vienas SQL JOIN tarp skelbimo ir studento įgūdžių, surikiuotas pagal sutapimų skaičių.',
      ],
      en: [
        'Plain PHP with no framework, but an MVC structure: one entry point, a hand-written router, controllers, models and views. It makes the path from URL to SQL and back easy to follow.',
        'A 14-table database with foreign keys and many-to-many relations (students–skills, jobs–skills, students–jobs through applications).',
        'Applications only move through allowed transitions (submitted → reviewed → interview → accepted, or rejected), and every change is written to a history table in the same transaction.',
        'Rules live in the database, not only in PHP: UNIQUE (job_id, student_id) blocks duplicate applications even if two requests arrive at once.',
        'Security from the start: PDO prepared statements, password_hash (bcrypt), CSRF tokens on every form, output escaping against XSS, and the session re-validated on every request.',
        'Every company action checks ownership (WHERE id = ? AND company_id = ?), so one company cannot edit another\u2019s postings by changing an ID in the address bar.',
        'CVs are checked by their real content type, not the extension, and stored outside the public folder – only a company the student applied to can download one.',
        'Recommendations are a single SQL join between a job\u2019s and a student\u2019s skills, ranked by the number of matches.',
      ],
    },
    next: {
      lt: [
        'Paleisti jį internete. GitHub Pages PHP nevykdo, todėl portalą kol kas galima parodyti tik ekrano nuotraukomis; reikia hostingo su PHP ir MySQL.',
        'Automatiniai testai. Dabar srautai tikrinti rankiniu būdu ir skriptais per HTTP – PHPUnit testai būsenų perėjimams ir teisėms būtų patikimesni.',
        'El. pašto pranešimai, kai keičiasi paraiškos būsena ar ateina nauja žinutė.',
        'Migracijų sistema vietoj vieno schema.sql failo, kad pakeitimus būtų galima taikyti neištrinant duomenų.',
      ],
      en: [
        'Put it online. GitHub Pages does not run PHP, so for now the portal can only be shown through screenshots; it needs hosting with PHP and MySQL.',
        'Automated tests. The flows are currently checked by hand and with HTTP scripts – PHPUnit tests for state transitions and permissions would be more reliable.',
        'Email notifications when an application changes state or a new message arrives.',
        'A migration system instead of a single schema.sql file, so changes can be applied without wiping data.',
      ],
    },
  },
  {
    slug: 'inside-the-box',
    live: 'https://bizuunas.itch.io/inside-the-box-game',
    year: '2026',
    title: { lt: 'Inside The Box', en: 'Inside The Box' },
    summary: {
      lt: 'Žaidžiamas ėjimais grįstas žaidimas: zonų tyrinėjimas, kovos sistema, evoliucijos mechanika, parduotuvė ir dialogai. Apie 95 KB GDScript kodo.',
      en: 'A turn-based game, playable in the browser: zone exploration, a combat system, an evolution mechanic, a shop and dialogue. Around 95 KB of GDScript.',
    },
    stack: ['Godot 4', 'GDScript'],
    role: {
      lt: 'Viskas: dizainas, kodas, sistemų architektūra.',
      en: 'Everything: design, code, systems architecture.',
    },
    brief: {
      lt: 'Asmeninis projektas, kuriuo norėjau išbandyti, ar sugebu suprojektuoti sistemas, kurios viena nuo kitos priklauso — kova, progresas, ekonomika — ir išlaikyti kodą tvarkingą, kai jų daugėja.',
      en: 'A personal project to find out whether I could design systems that depend on each other — combat, progression, economy — and keep the code organised as they multiplied.',
    },
    decisions: {
      lt: [
        'Kodas suskaidytas į modulius: autoload (būsena), core (duomenys ir žemėlapis), combat, explore ir ui. Kiekvienas atsako už vieną dalyką.',
        'Žaidimo būsena laikoma viename autoload singletone, kad scenos nesikalbėtų tiesiogiai tarpusavyje.',
        'Kovos sistema — didžiausias failas (31 KB). Tai ženklas, kad ją reikėtų skaidyti toliau.',
      ],
      en: [
        'The code is split into modules: autoload (state), core (data and map), combat, explore and ui. Each is responsible for one thing.',
        'Game state lives in a single autoload singleton so scenes never talk to each other directly.',
        'The combat system is the largest file at 31 KB. That is a signal it should be split further.',
      ],
    },
    next: {
      lt: [
        'Išskaidyčiau combat.gd — vienas 31 KB failas yra per daug.',
        'Pridėčiau išsaugojimo sistemą — dabar progresas dingsta uždarius naršyklės kortelę.',
      ],
      en: [
        'Split combat.gd — one 31 KB file is too much in one place.',
        'Add a save system — progress is lost when the browser tab closes.',
      ],
    },
  },
];

/* ---------- helpers ---------- */

/** Look up a UI string: t('nav.work', 'en') */
export function t(key, lang) {
  const entry = ui[key];
  if (!entry) throw new Error(`Missing UI string: ${key}`);
  return entry[lang] ?? entry[DEFAULT_LANG];
}

/** Pick the right side of a { lt, en } pair. */
export function pick(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value[lang] ?? value[DEFAULT_LANG];
  }
  return value;
}

/**
 * Build a URL that respects the base path and the language.
 * href('', 'lt') -> "/"            href('', 'en') -> "/en/"
 * href('projektai/x', 'lt')        href('en/projects/x', 'en')
 */
export function href(path, base = '/') {
  const clean = String(path).replace(/^\/+|\/+$/g, '');
  const prefix = base.endsWith('/') ? base : base + '/';
  return clean ? `${prefix}${clean}/` : prefix;
}

/** The same page in the other language, used by the language switch. */
export function otherLang(lang) {
  return lang === 'lt' ? 'en' : 'lt';
}
