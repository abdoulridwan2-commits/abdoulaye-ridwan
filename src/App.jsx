import { useState, useEffect } from "react";
import "./App.css";

// =====================================================
// 1. TRADUCTIONS FRANÇAIS / ANGLAIS
// =====================================================

const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Expertises",
      projects: "Projets",
      contact: "Contact",
      talk: "Me contacter",
    },

    hero: {
      index: "PORTFOLIO PERSONNEL / 2026—2027",
      location: "KARA, TOGO",
      greeting: "Explorer le monde.",
      title: "Comprendre les espaces.",
      profession: "Construire le numérique.",
      description:
        "Je suis étudiant en géographie ; développeur Full Stack; Pruduct engeneer; Data analystic/AI junior. Je m'intéresse aux liens entre territoires, données et technologies pour imaginer des solutions utiles.",
      projects: "Explorer mes projets",
      contact: "Entrer en contact",
      discipline: "MON UNIVERS",
      geography: "GÉOGRAPHIE",
      technology: "TECHNOLOGIE",
      data: "DATA & IA",
      coordinates: "COORDONNÉES INDICATIVES",
      latitude: "LATITUDE",
      longitude: "LONGITUDE",
      mapLabel: "EXPLORATION GÉOSPATIALE",
      mapTitle: "Observer.",
      mapSubtitle: "Analyser. Construire.",
      scroll: "DÉFILER POUR EXPLORER",
      status: "EN APPRENTISSAGE ET EN CONSTRUCTION",
    },

    about: {
      index: "02 / À PROPOS",
      eyebrow: "MON PARCOURS",
      title: "Entre territoires",
      titleAccent: "et technologies.",
      paragraph:
        "Je suis étudiant en géographie à l'Université de Kara et développeur Full Stack; Pruduct engeneer; Data analystic/AI junior au Togo.",
      paragraphTwo:
        "Mon parcours se construit autour de deux univers complémentaires : comprendre les territoires et apprendre à concevoir des solutions numériques. Je m'intéresse particulièrement à la manière dont les données et les technologies peuvent aider à mieux observer, analyser et valoriser notre environnement.",
      note: "Un parcours en évolution, guidé par la curiosité et l'apprentissage continu.",
      locationLabel: "BASE D'EXPLORATION",
      location: "Kara, Togo",
      statusLabel: "ÉTAT DU PARCOURS",
      status: "Apprentissage continu",
      dimensions: "TROIS AXES D'EXPLORATION",
      geographyTitle: "Géographie",
      geographyText:
        "Comprendre les territoires, les dynamiques spatiales et les relations entre les sociétés et leur environnement.",
      technologyTitle: "Technologie",
      technologyText:
        "Apprendre à concevoir des applications web et des outils numériques pour répondre à des besoins concrets.",
      dataTitle: "Data & IA",
      dataText:
        "Explorer les données, l'analyse et l'intelligence artificielle pour produire des informations utiles à la décision.",
      footer: "OBSERVER · APPRENDRE · CONSTRUIRE",
    },

    // Nouvelle section : expertises
    skills: {
      index: "03 / EXPERTISES",
      eyebrow: "MES DOMAINES DE TRAVAIL",
      title: "Des connaissances",
      titleAccent: "en construction.",
      introduction:
        "Un profil à la croisée de la géographie et de la technologie. Voici les domaines que j'étudie, que je pratique et que je développe progressivement.",
      practice: "EN PRATIQUE",
      learning: "EN APPRENTISSAGE",
      academic: "FORMATION UNIVERSITAIRE",
      developing: "EN DÉVELOPPEMENT",

      items: [
        {
          number: "01",
          code: "GEO / SPATIAL",
          title: "Géographie & analyse spatiale",
          description:
            "Étudier les territoires, comprendre les dynamiques spatiales et explorer les données géographiques pour mieux analyser l'espace.",
          status: "FORMATION UNIVERSITAIRE",
          tags: ["Géographie", "Territoires", "Analyse spatiale"],
        },
        {
          number: "02",
          code: "MAP / CARTO",
          title: "Cartographie",
          description:
            "Développer mes compétences en représentation cartographique, lecture de cartes et visualisation des phénomènes géographiques.",
          status: "EN APPRENTISSAGE",
          tags: ["Cartographie", "Cartes thématiques", "SIG"],
        },
        {
          number: "03",
          code: "WEB / FULL STACK",
          title: "Développement Full Stack",
          description:
            "Concevoir des interfaces web et construire progressivement des applications avec des technologies frontend et backend.",
          status: "EN PRATIQUE",
          tags: ["HTML / CSS", "JavaScript / React", "Python / Django"],
        },
        {
          number: "04",
          code: "PRODUCT / BUILD",
          title: "Product Engineering",
          description:
            "Apprendre à transformer un besoin concret en produit numérique : réflexion, conception, développement, tests et amélioration.",
          status: "EN DÉVELOPPEMENT",
          tags: ["Conception", "Architecture", "Amélioration produit"],
        },
        {
          number: "05",
          code: "DATA / AI",
          title: "Data & Intelligence artificielle",
          description:
            "Explorer l'analyse de données, leur visualisation et les possibilités de l'intelligence artificielle dans les solutions numériques.",
          status: "EN APPRENTISSAGE",
          tags: ["Python", "Analyse de données", "IA"],
        },
      ],

      footer: "APPRENDRE · EXPÉRIMENTER · PROGRESSER",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Expertise",
      projects: "Projects",
      contact: "Contact",
      talk: "Contact me",
    },

    hero: {
      index: "PERSONAL PORTFOLIO / 2026—2027",
      location: "KARA, TOGO",
      greeting: "Explore the world.",
      title: "Understand spaces.",
      profession: "Build digital solutions.",
      description:
        "I am a Geography student and self-taught Full Stack developer. I am interested in the connections between territories, data and technology to create useful solutions.",
      projects: "Explore my projects",
      contact: "Get in touch",
      discipline: "MY UNIVERSE",
      geography: "GEOGRAPHY",
      technology: "TECHNOLOGY",
      data: "DATA & AI",
      coordinates: "INDICATIVE COORDINATES",
      latitude: "LATITUDE",
      longitude: "LONGITUDE",
      mapLabel: "GEOSPATIAL EXPLORATION",
      mapTitle: "Observe.",
      mapSubtitle: "Analyze. Build.",
      scroll: "SCROLL TO EXPLORE",
      status: "LEARNING AND BUILDING",
    },

    about: {
      index: "02 / ABOUT",
      eyebrow: "MY JOURNEY",
      title: "Between territories",
      titleAccent: "and technology.",
      paragraph:
        "I am a Geography student at the University of Kara and a self-taught Full Stack developer in Togo.",
      paragraphTwo:
        "My journey is built around two complementary fields: understanding territories and learning to design digital solutions. I am particularly interested in how data and technology can help us observe, analyze and make better use of our environment.",
      note: "An evolving journey guided by curiosity and continuous learning.",
      locationLabel: "BASE OF EXPLORATION",
      location: "Kara, Togo",
      statusLabel: "JOURNEY STATUS",
      status: "Continuous learning",
      dimensions: "THREE AREAS OF EXPLORATION",
      geographyTitle: "Geography",
      geographyText:
        "Understanding territories, spatial dynamics and relationships between societies and their environment.",
      technologyTitle: "Technology",
      technologyText:
        "Learning to build web applications and digital tools that address real needs.",
      dataTitle: "Data & AI",
      dataText:
        "Exploring data, analytics and artificial intelligence to produce useful information for decision-making.",
      footer: "OBSERVE · LEARN · BUILD",
    },

    // New section: expertise
    skills: {
      index: "03 / EXPERTISE",
      eyebrow: "MY AREAS OF WORK",
      title: "Knowledge",
      titleAccent: "in progress.",
      introduction:
        "A profile at the intersection of geography and technology. These are the fields I study, practice and progressively develop.",
      practice: "IN PRACTICE",
      learning: "LEARNING",
      academic: "UNIVERSITY STUDIES",
      developing: "IN DEVELOPMENT",

      items: [
        {
          number: "01",
          code: "GEO / SPATIAL",
          title: "Geography & Spatial Analysis",
          description:
            "Studying territories, understanding spatial dynamics and exploring geographic data to better analyze space.",
          status: "UNIVERSITY STUDIES",
          tags: ["Geography", "Territories", "Spatial analysis"],
        },
        {
          number: "02",
          code: "MAP / CARTO",
          title: "Cartography",
          description:
            "Developing skills in cartographic representation, map reading and visualization of geographic phenomena.",
          status: "LEARNING",
          tags: ["Cartography", "Thematic maps", "GIS"],
        },
        {
          number: "03",
          code: "WEB / FULL STACK",
          title: "Full Stack Development",
          description:
            "Designing web interfaces and progressively building applications using frontend and backend technologies.",
          status: "IN PRACTICE",
          tags: ["HTML / CSS", "JavaScript / React", "Python / Django"],
        },
        {
          number: "04",
          code: "PRODUCT / BUILD",
          title: "Product Engineering",
          description:
            "Learning to turn a real need into a digital product through research, design, development, testing and improvement.",
          status: "IN DEVELOPMENT",
          tags: ["Product design", "Architecture", "Product improvement"],
        },
        {
          number: "05",
          code: "DATA / AI",
          title: "Data & Artificial Intelligence",
          description:
            "Exploring data analysis, visualization and the possibilities of artificial intelligence in digital solutions.",
          status: "LEARNING",
          tags: ["Python", "Data analysis", "AI"],
        },
      ],

      footer: "LEARN · EXPERIMENT · PROGRESS",
    },
  },
};

// =====================================================
// 2. COMPOSANT PRINCIPAL
// =====================================================

function App() {
  // Le thème choisi est conservé dans le navigateur.
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "light",
  );

  // La langue choisie est également mémorisée.
  const [language, setLanguage] = useState(
    () => localStorage.getItem("portfolio-language") || "fr",
  );

  // État du menu sur les petits écrans.
  const [menuOpen, setMenuOpen] = useState(false);

  // Application du thème au document.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Application de la langue au document.
  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  // Traductions utilisées dans toute la page.
  const t = translations[language];

  // Liens de navigation.
  const navigation = [
    { label: t.nav.home, href: "#accueil" },
    { label: t.nav.about, href: "#apropos" },
    { label: t.nav.skills, href: "#competences" },
    { label: t.nav.projects, href: "#projets" },
    { label: t.nav.contact, href: "#contact" },
  ];

  // Inversion du thème.
  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  // =====================================================
  // 3. AFFICHAGE
  // =====================================================

  return (
    <div className="portfolio">
      {/* EN-TÊTE ET NAVIGATION */}
      <header className="navbar">
        <a href="#accueil" className="logo">
          AR<span>.</span>
          <small>GEOTECH</small>
        </a>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <select
            className="language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label="Choisir la langue"
          >
            <option value="fr">FR</option>
            <option value="en">EN</option>
          </select>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Changer le thème"
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          <a href="#contact" className="nav-contact">
            {t.nav.talk} <span>↗</span>
          </a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      <main>
        {/* =================================================
            4. PAGE D'ACCUEIL GEOTECH
        ================================================= */}

        <section className="hero-section" id="accueil">
          <div className="hero-content">
            <div className="hero-index">
              <span className="index-line"></span>
              {t.hero.index}
            </div>

            <div className="hero-location">
              <span className="location-marker">●</span>
              {t.hero.location}
            </div>

            <p className="hero-greeting">{t.hero.greeting}</p>

            <h1>
              Abdoulaye
              <br />
              <span>Ridwan.</span>
            </h1>

            <div className="hero-profession">
              <p>{t.hero.title}</p>
              <p>{t.hero.profession}</p>
            </div>

            <p className="hero-description">{t.hero.description}</p>

            <div className="hero-buttons">
              <a href="#projets" className="primary-button">
                {t.hero.projects} <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                {t.hero.contact}
              </a>
            </div>

            <div className="hero-signature">
              <span className="signature-line"></span>
              <span>GEOGRAPHY × TECHNOLOGY × INNOVATION</span>
            </div>
          </div>

          {/* COLONNE DROITE : UNIVERS CARTOGRAPHIQUE */}
          <div className="hero-visual">
            <div className="map-panel">
              <div className="map-top">
                <span>{t.hero.mapLabel}</span>
                <span className="map-number">01 / 05</span>
              </div>

              <div className="topographic-map">
                <svg
                  className="contour-lines"
                  viewBox="0 0 600 600"
                  preserveAspectRatio="xMidYMid slice"
                  aria-hidden="true"
                >
                  <path d="M-40 130 C90 20 150 220 270 120 S460 20 650 130" />
                  <path d="M-40 160 C90 50 150 250 270 150 S460 50 650 160" />
                  <path d="M-40 190 C90 80 150 280 270 180 S460 80 650 190" />
                  <path d="M-40 220 C90 110 150 310 270 210 S460 110 650 220" />
                  <path d="M-40 250 C90 140 150 340 270 240 S460 140 650 250" />
                  <path d="M-40 400 C100 280 190 500 310 390 S490 290 650 400" />
                  <path d="M-40 430 C100 310 190 530 310 420 S490 320 650 430" />
                  <path d="M-40 460 C100 340 190 560 310 450 S490 350 650 460" />
                  <path d="M-40 490 C100 370 190 590 310 480 S490 380 650 490" />
                  <path d="M-40 520 C100 400 190 620 310 510 S490 410 650 520" />
                </svg>

                <div className="map-grid"></div>

                <span className="map-coordinate coordinate-one">09°33'N</span>
                <span className="map-coordinate coordinate-two">01°11'E</span>

                <div className="map-marker">
                  <span className="marker-pulse"></span>
                  <span className="marker-center"></span>
                </div>

                <div className="map-place">
                  <span className="place-dot"></span>
                  KARA
                  <small>TOGO / WEST AFRICA</small>
                </div>

                <div className="compass">
                  <span>N</span>
                  <span className="compass-arrow">↑</span>
                </div>

                <div className="map-scale">
                  <span></span>
                  <small>0 — 10 KM</small>
                </div>
              </div>

              <div className="map-information">
                <div>
                  <span className="info-label">{t.hero.latitude}</span>
                  <strong>09° 33′ N</strong>
                </div>

                <div>
                  <span className="info-label">{t.hero.longitude}</span>
                  <strong>01° 11′ E</strong>
                </div>

                <div className="map-status">
                  <span className="status-dot"></span>
                  {t.hero.status}
                </div>
              </div>
            </div>

            <div className="visual-caption">
              <span>01 — GEO / TECH</span>
              <strong>{t.hero.mapTitle}</strong>
              <strong>{t.hero.mapSubtitle}</strong>
            </div>
          </div>
        </section>

        {/* BANDEAU DES DOMAINES */}
        <section className="discipline-strip">
          <span>{t.hero.discipline}</span>

          <div>
            <span>01</span> {t.hero.geography}
          </div>

          <div>
            <span>02</span> {t.hero.technology}
          </div>

          <div>
            <span>03</span> {t.hero.data}
          </div>

          <a href="#apropos">
            {t.hero.scroll} <span>↓</span>
          </a>
        </section>

        {/* =================================================
            5. SECTION À PROPOS
        ================================================= */}

        <section className="about-section" id="apropos">
          <div className="about-heading">
            <div className="about-index">
              <span className="index-line"></span>
              {t.about.index}
            </div>

            <p className="about-eyebrow">{t.about.eyebrow}</p>

            <h2>
              {t.about.title}
              <br />
              <span>{t.about.titleAccent}</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-description">
              <p className="about-intro">{t.about.paragraph}</p>

              <p className="about-text">{t.about.paragraphTwo}</p>

              <div className="about-note">
                <span className="note-symbol">✳</span>
                <p>{t.about.note}</p>
              </div>
            </div>

            <aside className="about-notebook">
              <div className="notebook-top">
                <span>FIELD NOTES / 001</span>
                <span>GEO × TECH</span>
              </div>

              <div className="notebook-symbol">
                <span className="notebook-circle"></span>
                <span className="notebook-cross">+</span>
              </div>

              <div className="notebook-details">
                <div>
                  <span>{t.about.locationLabel}</span>
                  <strong>{t.about.location}</strong>
                </div>

                <div>
                  <span>{t.about.statusLabel}</span>
                  <strong>{t.about.status}</strong>
                </div>
              </div>

              <div className="notebook-bottom">
                <span>09°33'N / 01°11'E</span>
                <span>TOGO</span>
              </div>
            </aside>
          </div>

          <div className="about-dimensions">
            <div className="dimensions-heading">
              <span>{t.about.dimensions}</span>
              <span>01 — 03</span>
            </div>

            <div className="dimension-grid">
              <article className="dimension-card">
                <div className="dimension-top">
                  <span>01 / GEO</span>
                  <span className="dimension-symbol">⌖</span>
                </div>

                <h3>{t.about.geographyTitle}</h3>
                <p>{t.about.geographyText}</p>

                <div className="dimension-line"></div>
              </article>

              <article className="dimension-card">
                <div className="dimension-top">
                  <span>02 / DEV</span>
                  <span className="dimension-symbol">⌘</span>
                </div>

                <h3>{t.about.technologyTitle}</h3>
                <p>{t.about.technologyText}</p>

                <div className="dimension-line"></div>
              </article>

              <article className="dimension-card">
                <div className="dimension-top">
                  <span>03 / DATA</span>
                  <span className="dimension-symbol">◈</span>
                </div>

                <h3>{t.about.dataTitle}</h3>
                <p>{t.about.dataText}</p>

                <div className="dimension-line"></div>
              </article>
            </div>
          </div>

          <div className="about-footer">
            <span>{t.about.footer}</span>
            <span>AR. — 2026 / 2027</span>
          </div>
        </section>

        {/* =================================================
            6. SECTION EXPERTISES
        ================================================= */}

        <section className="skills-section" id="competences">
          {/* EN-TÊTE DE LA SECTION */}
          <div className="skills-heading">
            <div className="skills-index">
              <span className="index-line"></span>
              {t.skills.index}
            </div>

            <p className="skills-eyebrow">{t.skills.eyebrow}</p>

            <h2>
              {t.skills.title}
              <br />
              <span>{t.skills.titleAccent}</span>
            </h2>

            <p className="skills-introduction">{t.skills.introduction}</p>
          </div>

          {/* LISTE DES DOMAINES */}
          <div className="skills-list">
            {t.skills.items.map((item) => (
              <article className="skill-item" key={item.number}>
                {/* Numéro et code du domaine */}
                <div className="skill-reference">
                  <span className="skill-number">{item.number}</span>
                  <span className="skill-code">{item.code}</span>
                </div>

                {/* Description du domaine */}
                <div className="skill-main">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  {/* Technologies et notions associées */}
                  <div className="skill-tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>

                {/* Statut réel du domaine */}
                <div className="skill-status">
                  <span className="skill-status-dot"></span>
                  <span>{item.status}</span>
                </div>
              </article>
            ))}
          </div>

          {/* SIGNATURE DE LA SECTION */}
          <div className="skills-footer">
            <span>{t.skills.footer}</span>
            <span>AR. — 03 / 05</span>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
