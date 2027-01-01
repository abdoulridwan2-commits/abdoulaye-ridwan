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
      stack: "Tech Stack & Tools",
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
        "Je suis étudiant en géographie à l’Université de Kara et développeur Full Stack autodidacte. Je m’intéresse aux liens entre territoires, données et technologies pour imaginer des solutions utiles.",
      projects: "Explorer mes projets",
      contact: "Entrer en contact",
      discipline: "MON UNIVERS",
      geography: "GÉOGRAPHIE",
      technology: "TECHNOLOGIE",
      data: "DATA & IA",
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
        "Étudiant en Licence 3 de Géographie à l’Université de Kara, je suis passionné par les technologies et animé par l’envie de créer des solutions numériques utiles, capables de répondre à des besoins concrets.",
      paragraphTwo:
        "Mon aventure dans le numérique commence en 2025. Initié au HTML et au CSS avec mon frère, j'ai poursuivi mon apprentissage en autodidacte avant de découvrir les bases de Python. Depuis, je développe progressivement mes compétences en frontend, backend, data et intelligence artificielle.",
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

    skills: {
      index: "03 / EXPERTISES",
      eyebrow: "MES DOMAINES DE TRAVAIL",
      title: "Des connaissances",
      titleAccent: "en construction.",
      introduction:
        "Un profil à la croisée de la géographie et de la technologie. Voici les domaines que j'étudie, que je pratique et que je développe progressivement.",
      items: [
        {
          number: "01",
          code: "GEO / SPATIAL",
          title: "Géographie & analyse spatiale",
          description:
            "Étudier les territoires, comprendre les dynamiques spatiales et explorer les données géographiques.",
          status: "FORMATION UNIVERSITAIRE",
          tags: ["Géographie", "Territoires", "Analyse spatiale"],
        },
        {
          number: "02",
          code: "MAP / CARTO",
          title: "Cartographie",
          description:
            "Développer mes compétences en représentation cartographique, lecture de cartes et visualisation géographique.",
          status: "EN APPRENTISSAGE",
          tags: ["Cartographie", "Cartes thématiques", "SIG"],
        },
        {
          number: "03",
          code: "WEB / FULL STACK",
          title: "Développement Full Stack",
          description:
            "Concevoir des interfaces web et construire progressivement des applications frontend et backend.",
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
            "Explorer l'analyse de données, leur visualisation et les possibilités de l'intelligence artificielle.",
          status: "EN APPRENTISSAGE",
          tags: ["Python", "Analyse de données", "IA"],
        },
      ],
      footer: "APPRENDRE · EXPÉRIMENTER · PROGRESSER",
    },

    // Nouvelle section indépendante : Tech Stack & Tools.
    stack: {
      index: "04 / TECH STACK & TOOLS",
      eyebrow: "MON ENVIRONNEMENT TECHNIQUE",
      title: "Les technologies",
      titleAccent: "que j'utilise.",
      introduction:
        "Les langages, frameworks et outils que j'utilise dans mes projets et mon apprentissage.",
      categories: [
        {
          number: "01",
          code: "FRONTEND",
          title: "Développement Frontend",
          tools: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS"],
        },
        {
          number: "02",
          code: "BACKEND",
          title: "Développement Backend",
          tools: ["Python", "Django", "Django REST Framework"],
        },
        {
          number: "03",
          code: "DATA / GEO",
          title: "Data & Géographie",
          tools: [
            "Pandas",
            "GeoPandas",
            "Folium",
            "Streamlit",
            "Plotly",
            "QGIS",
            "OpenStreetMap",
          ],
        },
        {
          number: "04",
          code: "DEVELOPMENT TOOLS",
          title: "Outils de développement",
          tools: ["Git", "GitHub", "VS Code"],
        },
        {
          number: "05",
          code: "AI",
          title: "Intelligence artificielle",
          tools: ["Prompt Engineering", "Assistants IA"],
        },
      ],
      footer: "EXPLORER · UTILISER · PROGRESSER",
    },

    projects: {
      index: "05 / PROJETS",
      eyebrow: "SÉLECTION DE RÉALISATIONS",
      title: "Des idées",
      titleAccent: "en action.",
      introduction:
        "Des projets autour de la donnée, de la géographie et du développement web. Chaque statut reflète l'état réel du travail.",
      completed: "RÉALISÉ",
      inProgress: "EN DÉVELOPPEMENT",
      learning: "EN APPRENTISSAGE",
      github: "Voir le code",
      live: "Voir le projet",
      profile: "Découvrir tous mes projets sur GitHub",
      footer: "EXPLORER · CONSTRUIRE · AMÉLIORER",

      groups: [
        {
          id: "data",
          title: "Data, géographie & IA",
          code: "01 / DATA & GEO",
          items: [
            {
              name: "Togo Digital Access",
              description:
                "Explorer l'accès aux télécommunications et aux services numériques afin d'aider à orienter les investissements par préfecture.",
              stack: ["Streamlit", "Folium", "GeoPandas"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/Togo_Digital_Access",
            },
            {
              name: "Énergie au Togo",
              description:
                "Tableau de bord consacré à l'accès à l'électricité, aux énergies propres et aux ressources forestières.",
              stack: ["Streamlit", "Plotly", "Folium"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/defis2-energie-togo",
            },
            {
              name: "Boussole Santé Togo",
              description:
                "Assistant d'orientation santé conçu pour faciliter l'accès à des informations utiles, sans remplacer l'avis d'un professionnel de santé.",
              stack: ["IA", "WhatsApp"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/boussole-sante-togo",
            },
            {
              name: "Éducation au Togo",
              description:
                "Tableau de bord d'exploration des données liées à la formation et à l'emploi.",
              stack: ["Streamlit", "Pandas", "Plotly"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/defis2-education-togo",
            },
            {
              name: "AgriVision Togo",
              description:
                "Projet réalisé dans le cadre d'un Data Challenge. Le travail a été commencé, mais n'est pas encore terminé.",
              stack: ["Data", "Agriculture"],
              status: "inProgress",
            },
            {
              name: "Premiers travaux de cartographie",
              description:
                "Première prise en main de QGIS : récupération de données OpenStreetMap et représentation de points pour cinq villes du Togo.",
              stack: ["QGIS", "OpenStreetMap", "SIG"],
              status: "learning",
            },
          ],
        },
        {
          id: "web",
          title: "Développement web",
          code: "02 / WEB PRODUCTS",
          items: [
            {
              name: "Domi",
              description:
                "Plateforme immobilière pour faciliter la recherche et la publication d'annonces de logements, boutiques et terrains au Togo.",
              stack: ["React", "Vite", "Django REST"],
              status: "inProgress",
              liveUrl: "https://domi-frontend-tau.vercel.app",
              repo: "https://github.com/abdoulridwan2-commits/domi-frontend",
              backend: "https://github.com/abdoulridwan2-commits/domi-backend",
            },
            {
              name: "NEXORA",
              description:
                "Plateforme en construction pour accompagner les fonctionnaires dans la préparation de la retraite et le développement de projets entrepreneuriaux.",
              stack: ["React", "Vite"],
              status: "inProgress",
              liveUrl: "https://nexora-navy-rho.vercel.app/",
              repo: "https://github.com/abdoulridwan2-commits/NEXORA",
            },
            {
              name: "Gestion-Stock",
              description:
                "Application de gestion des produits et des mouvements de stock destinée aux petits commerces.",
              stack: ["React", "Django REST"],
              status: "inProgress",
              repo: "https://github.com/abdoulridwan2-commits/gestion-stock",
            },
            {
              name: "Rido",
              description:
                "Projet AgriTech développé en collaboration, actuellement en cours de construction.",
              stack: ["React", "Django"],
              status: "inProgress",
              repo: "https://github.com/abdoulridwan2-commits/rido",
            },
            {
              name: "TogoSkills",
              description:
                "Projet de plateforme développé en collaboration et actuellement en développement.",
              stack: ["Développement web"],
              status: "inProgress",
            },
            {
              name: "Coffre-fort numérique",
              description:
                "Projet d'application JavaScript pour organiser et protéger des informations numériques.",
              stack: ["JavaScript"],
              status: "inProgress",
            },
          ],
        },
      ],
    },

    contact: {
      index: "06 / CONTACT",
      eyebrow: "ENTRONS EN CONTACT",
      title: "Une idée,",
      titleAccent: "un projet ?",
      description:
        "Tu as une idée, une proposition de collaboration ou simplement envie d'échanger autour de la géographie et des technologies ? Je serai ravi d'en discuter.",
      emailLabel: "ÉCRIS-MOI",
      emailButton: "M'envoyer un e-mail",
      githubLabel: "RETROUVE-MOI SUR",
      githubButton: "Visiter mon GitHub",
      availability: "OUVERT AUX ÉCHANGES ET COLLABORATIONS",
      footerText: "Construire des solutions utiles, apprendre et progresser.",
      copyright: "Tous droits réservés.",
      location: "KARA, TOGO",
      backToTop: "RETOUR EN HAUT",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Expertise",
      stack: "Tech Stack & Tools",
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
        "I am a third-year Geography student at the University of Kara, passionate about technology and motivated to create useful digital solutions that address real needs.",
      paragraphTwo:
        "My digital journey began in 2025. After learning HTML and CSS with my brother, I continued learning independently and discovered the basics of Python. Since then, I have progressively developed my skills in frontend, backend, data and artificial intelligence.",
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

    skills: {
      index: "03 / EXPERTISE",
      eyebrow: "MY AREAS OF WORK",
      title: "Knowledge",
      titleAccent: "in progress.",
      introduction:
        "A profile at the intersection of geography and technology. These are the fields I study, practice and progressively develop.",
      items: [
        {
          number: "01",
          code: "GEO / SPATIAL",
          title: "Geography & Spatial Analysis",
          description:
            "Studying territories, understanding spatial dynamics and exploring geographic data.",
          status: "UNIVERSITY STUDIES",
          tags: ["Geography", "Territories", "Spatial analysis"],
        },
        {
          number: "02",
          code: "MAP / CARTO",
          title: "Cartography",
          description:
            "Developing skills in cartographic representation, map reading and geographic visualization.",
          status: "LEARNING",
          tags: ["Cartography", "Thematic maps", "GIS"],
        },
        {
          number: "03",
          code: "WEB / FULL STACK",
          title: "Full Stack Development",
          description:
            "Designing web interfaces and progressively building frontend and backend applications.",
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
            "Exploring data analysis, visualization and the possibilities of artificial intelligence.",
          status: "LEARNING",
          tags: ["Python", "Data analysis", "AI"],
        },
      ],
      footer: "LEARN · EXPERIMENT · PROGRESS",
    },

    // Nouvelle section indépendante en anglais.
    stack: {
      index: "04 / TECH STACK & TOOLS",
      eyebrow: "MY TECHNICAL ENVIRONMENT",
      title: "The technologies",
      titleAccent: "I use.",
      introduction:
        "The languages, frameworks and tools I use in my projects and learning journey.",
      categories: [
        {
          number: "01",
          code: "FRONTEND",
          title: "Frontend Development",
          tools: ["HTML", "CSS", "JavaScript", "React", "Vite", "Tailwind CSS"],
        },
        {
          number: "02",
          code: "BACKEND",
          title: "Backend Development",
          tools: ["Python", "Django", "Django REST Framework"],
        },
        {
          number: "03",
          code: "DATA / GEO",
          title: "Data & Geography",
          tools: [
            "Pandas",
            "GeoPandas",
            "Folium",
            "Streamlit",
            "Plotly",
            "QGIS",
            "OpenStreetMap",
          ],
        },
        {
          number: "04",
          code: "DEVELOPMENT TOOLS",
          title: "Development Tools",
          tools: ["Git", "GitHub", "VS Code"],
        },
        {
          number: "05",
          code: "AI",
          title: "Artificial Intelligence",
          tools: ["Prompt Engineering", "AI Assistants"],
        },
      ],
      footer: "EXPLORE · USE · PROGRESS",
    },

    projects: {
      index: "05 / PROJECTS",
      eyebrow: "SELECTED WORK",
      title: "Ideas",
      titleAccent: "into action.",
      introduction:
        "Projects exploring data, geography and web development. Each status reflects the current state of the work.",
      completed: "COMPLETED",
      inProgress: "IN DEVELOPMENT",
      learning: "LEARNING",
      github: "View code",
      live: "View project",
      profile: "Explore all my projects on GitHub",
      footer: "EXPLORE · BUILD · IMPROVE",

      groups: [
        {
          id: "data",
          title: "Data, geography & AI",
          code: "01 / DATA & GEO",
          items: [
            {
              name: "Togo Digital Access",
              description:
                "Exploring access to telecommunications and digital services to help guide investment priorities by prefecture.",
              stack: ["Streamlit", "Folium", "GeoPandas"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/Togo_Digital_Access",
            },
            {
              name: "Energy in Togo",
              description:
                "A dashboard exploring access to electricity, clean energy and forest resources.",
              stack: ["Streamlit", "Plotly", "Folium"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/defis2-energie-togo",
            },
            {
              name: "Boussole Santé Togo",
              description:
                "A health information and orientation assistant designed to provide useful guidance, not replace a healthcare professional.",
              stack: ["AI", "WhatsApp"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/boussole-sante-togo",
            },
            {
              name: "Education in Togo",
              description:
                "A dashboard exploring data related to education and employment.",
              stack: ["Streamlit", "Pandas", "Plotly"],
              status: "completed",
              repo: "https://github.com/abdoulridwan2-commits/defis2-education-togo",
            },
            {
              name: "AgriVision Togo",
              description:
                "A project started as part of a Data Challenge. Work has begun but is not yet finished.",
              stack: ["Data", "Agriculture"],
              status: "inProgress",
            },
            {
              name: "First cartography exercises",
              description:
                "First steps with QGIS: retrieving OpenStreetMap data and plotting points for five cities in Togo.",
              stack: ["QGIS", "OpenStreetMap", "GIS"],
              status: "learning",
            },
          ],
        },
        {
          id: "web",
          title: "Web development",
          code: "02 / WEB PRODUCTS",
          items: [
            {
              name: "Domi",
              description:
                "A real-estate platform designed to make it easier to find and publish listings for homes, shops and land in Togo.",
              stack: ["React", "Vite", "Django REST"],
              status: "inProgress",
              liveUrl: "https://domi-frontend-tau.vercel.app",
              repo: "https://github.com/abdoulridwan2-commits/domi-frontend",
              backend: "https://github.com/abdoulridwan2-commits/domi-backend",
            },
            {
              name: "NEXORA",
              description:
                "A platform in development to support civil servants with retirement preparation and entrepreneurship projects.",
              stack: ["React", "Vite"],
              status: "inProgress",
              liveUrl: "https://nexora-navy-rho.vercel.app/",
              repo: "https://github.com/abdoulridwan2-commits/NEXORA",
            },
            {
              name: "Gestion-Stock",
              description:
                "An application for managing products and stock movements for small businesses.",
              stack: ["React", "Django REST"],
              status: "inProgress",
              repo: "https://github.com/abdoulridwan2-commits/gestion-stock",
            },
            {
              name: "Rido",
              description:
                "An AgriTech project being developed collaboratively.",
              stack: ["React", "Django"],
              status: "inProgress",
              repo: "https://github.com/abdoulridwan2-commits/rido",
            },
            {
              name: "TogoSkills",
              description:
                "A collaborative platform project currently in development.",
              stack: ["Web development"],
              status: "inProgress",
            },
            {
              name: "Digital vault",
              description:
                "A JavaScript application project for organizing and protecting digital information.",
              stack: ["JavaScript"],
              status: "inProgress",
            },
          ],
        },
      ],
    },

    contact: {
      index: "06 / CONTACT",
      eyebrow: "LET'S CONNECT",
      title: "An idea,",
      titleAccent: "a project?",
      description:
        "Have an idea, a collaboration proposal or simply want to talk about geography and technology? I would be happy to connect.",
      emailLabel: "WRITE TO ME",
      emailButton: "Send me an email",
      githubLabel: "FIND ME ON",
      githubButton: "Visit my GitHub",
      availability: "OPEN TO DISCUSSIONS AND COLLABORATIONS",
      footerText: "Building useful solutions, learning and growing.",
      copyright: "All rights reserved.",
      location: "KARA, TOGO",
      backToTop: "BACK TO TOP",
    },
  },
};

// =====================================================
// 2. COMPOSANT PRINCIPAL
// =====================================================

function App() {
  // Thème et langue conservés dans le navigateur.
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "light",
  );

  const [language, setLanguage] = useState(
    () => localStorage.getItem("portfolio-language") || "fr",
  );

  // Six diapositives : les index vont de 0 à 5.
  const [activeSlide, setActiveSlide] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language];

  // Navigation mise à jour avec la nouvelle diapositive.
  const navigation = [
    { label: t.nav.home, number: "01" },
    { label: t.nav.about, number: "02" },
    { label: t.nav.skills, number: "03" },
    { label: t.nav.stack, number: "04" },
    { label: t.nav.projects, number: "05" },
    { label: t.nav.contact, number: "06" },
  ];

  // Synchronisation du thème et de la langue.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  // Change de diapositive et ferme le menu mobile.
  function goToSlide(index) {
    const nextIndex = Math.max(0, Math.min(index, 5));
    setActiveSlide(nextIndex);
    setMenuOpen(false);
  }

  function toggleTheme() {
    setTheme((current) => (current === "light" ? "dark" : "light"));
  }

  return (
    <div className="portfolio hybrid-portfolio">
      {/* EN-TÊTE FIXE */}
      <header className="navbar">
        <button
          type="button"
          className="logo"
          onClick={() => goToSlide(0)}
          aria-label="Retour à l'accueil"
        >
          AR<span>.</span>
          <small>GEOTECH</small>
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navigation.map((item, index) => (
            <button
              type="button"
              key={item.number}
              className={activeSlide === index ? "nav-item active" : "nav-item"}
              onClick={() => goToSlide(index)}
            >
              {item.label}
            </button>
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

          <button
            type="button"
            className="nav-contact"
            onClick={() => goToSlide(5)}
          >
            {t.nav.talk} <span>↗</span>
          </button>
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

      {/* ZONE DES DIAPOSITIVES */}
      <main className="slide-viewport">
        {/* 01 — ACCUEIL */}
        {activeSlide === 0 && (
          <section className="slide hero-section" id="accueil">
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
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => goToSlide(4)}
                >
                  {t.hero.projects} <span>↗</span>
                </button>

                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => goToSlide(5)}
                >
                  {t.hero.contact}
                </button>
              </div>

              <div className="hero-signature">
                <span className="signature-line"></span>
                <span>GEOGRAPHY × TECHNOLOGY × INNOVATION</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="map-panel">
                <div className="map-top">
                  <span>{t.hero.mapLabel}</span>
                  <span className="map-number">01 / 06</span>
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

            <div className="discipline-strip">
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
            </div>
          </section>
        )}

        {/* 02 — À PROPOS */}
        {activeSlide === 1 && (
          <section className="slide about-section" id="apropos">
            <div className="about-index">
              <span className="index-line"></span>
              {t.about.index}
            </div>

            <p className="about-eyebrow">{t.about.eyebrow}</p>

            <div className="about-content">
              <div className="about-description">
                <h2>
                  {t.about.title}
                  <br />
                  <span>{t.about.titleAccent}</span>
                </h2>

                <p className="about-intro">{t.about.paragraph}</p>
                <p className="about-text">{t.about.paragraphTwo}</p>

                <div className="about-note">
                  <span className="note-symbol">✳</span>
                  <p>{t.about.note}</p>
                </div>
              </div>

              <div className="portrait-panel">
                <img
                  src="/portrait.jpg"
                  alt="Portrait d'Abdoulaye Ridwan"
                  className="about-portrait"
                />
                <div className="portrait-caption">
                  <span>ABDOULAYE RIDWAN</span>
                  <span>KARA, TOGO</span>
                </div>
              </div>
            </div>

            <div className="about-notebook">
              <div className="notebook-top">
                <span>FIELD NOTES / 001</span>
                <span>GEO × TECH</span>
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
        )}

        {/* 03 — EXPERTISES */}
        {activeSlide === 2 && (
          <section className="slide skills-section" id="competences">
            <div className="skills-index">
              <span className="index-line"></span>
              {t.skills.index}
            </div>

            <p className="skills-eyebrow">{t.skills.eyebrow}</p>

            <div className="skills-heading">
              <h2>
                {t.skills.title}
                <br />
                <span>{t.skills.titleAccent}</span>
              </h2>
              <p className="skills-introduction">{t.skills.introduction}</p>
            </div>

            <div className="skills-list">
              {t.skills.items.map((item) => (
                <article className="skill-item" key={item.number}>
                  <div className="skill-reference">
                    <span className="skill-number">{item.number}</span>
                    <span className="skill-code">{item.code}</span>
                  </div>

                  <div className="skill-main">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <div className="skill-tags">
                      {item.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="skill-status">
                    <span className="skill-status-dot"></span>
                    <span>{item.status}</span>
                  </div>
                </article>
              ))}
            </div>

            <div className="skills-footer">
              <span>{t.skills.footer}</span>
              <span>AR. — 03 / 06</span>
            </div>
          </section>
        )}

        {/* 04 — TECH STACK & TOOLS */}
        {activeSlide === 3 && (
          <section className="slide stack-section" id="tech-stack">
            <div className="stack-index">
              <span className="index-line"></span>
              {t.stack.index}
            </div>

            <p className="stack-eyebrow">{t.stack.eyebrow}</p>

            <div className="stack-heading">
              <h2>
                {t.stack.title}
                <br />
                <span>{t.stack.titleAccent}</span>
              </h2>

              <p className="stack-introduction">{t.stack.introduction}</p>
            </div>

            {/* Les cartes sont générées automatiquement à partir des traductions. */}
            <div className="stack-grid">
              {t.stack.categories.map((category) => (
                <article className="stack-card" key={category.number}>
                  <div className="stack-card-top">
                    <span>{category.number}</span>
                    <span>{category.code}</span>
                  </div>

                  <h3>{category.title}</h3>

                  <div className="stack-tools">
                    {category.tools.map((tool) => (
                      <span className="stack-tool" key={tool}>
                        {tool}
                      </span>
                    ))}
                  </div>

                  <div className="stack-card-line"></div>
                </article>
              ))}
            </div>

            <div className="stack-footer">
              <span>{t.stack.footer}</span>
              <span>AR. — 04 / 06</span>
            </div>
          </section>
        )}

        {/* 05 — PROJETS EN CARROUSEL */}
        {activeSlide === 4 && (
          <section className="slide projects-section" id="projets">
            <div className="projects-index">
              <span className="index-line"></span>
              {t.projects.index}
            </div>

            <p className="projects-eyebrow">{t.projects.eyebrow}</p>

            <div className="projects-heading">
              <h2>
                {t.projects.title}
                <br />
                <span>{t.projects.titleAccent}</span>
              </h2>
              <p className="projects-introduction">{t.projects.introduction}</p>
            </div>

            {t.projects.groups.map((group) => (
              <div className="project-group" key={group.id}>
                <div className="project-group-heading">
                  <h3>{group.title}</h3>
                  <span>{group.code}</span>
                </div>

                <div className="projects-carousel">
                  {group.items.map((project, index) => (
                    <article className="project-card" key={project.name}>
                      <div className="project-card-top">
                        <span className="project-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`project-status status-${project.status}`}
                        >
                          <span className="project-status-dot"></span>
                          {project.status === "completed"
                            ? t.projects.completed
                            : project.status === "learning"
                              ? t.projects.learning
                              : t.projects.inProgress}
                        </span>
                      </div>

                      <h4>{project.name}</h4>

                      <p className="project-description">
                        {project.description}
                      </p>

                      <div className="project-stack">
                        {project.stack.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>

                      <div className="project-links">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.projects.live} <span>↗</span>
                          </a>
                        )}

                        {project.repo && (
                          <a
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {t.projects.github} <span>↗</span>
                          </a>
                        )}

                        {project.backend && (
                          <a
                            href={project.backend}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Backend <span>↗</span>
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            ))}

            <div className="projects-github">
              <span>GITHUB / ABDOULRIDWAN2-COMMITS</span>
              <a
                href="https://github.com/abdoulridwan2-commits"
                target="_blank"
                rel="noreferrer"
              >
                {t.projects.profile} <span>↗</span>
              </a>
            </div>

            <div className="projects-footer">
              <span>{t.projects.footer}</span>
              <span>AR. — 05 / 06</span>
            </div>
          </section>
        )}

        {/* 06 — CONTACT */}
        {activeSlide === 5 && (
          <section className="slide contact-section" id="contact">
            <div className="contact-index">
              <span className="index-line"></span>
              {t.contact.index}
            </div>

            <div className="contact-content">
              <div className="contact-main">
                <p className="contact-eyebrow">{t.contact.eyebrow}</p>

                <h2>
                  {t.contact.title}
                  <br />
                  <span>{t.contact.titleAccent}</span>
                </h2>

                <p className="contact-description">{t.contact.description}</p>

                <div className="contact-availability">
                  <span className="availability-dot"></span>
                  {t.contact.availability}
                </div>
              </div>

              <div className="contact-panel">
                <div className="contact-method">
                  <span className="contact-method-label">
                    {t.contact.emailLabel}
                  </span>

                  <a href="mailto:abdoulridwan2@gmail.com">
                    <span className="contact-icon">✉</span>
                    abdoulridwan2@gmail.com
                    <span>↗</span>
                  </a>
                </div>

                <div className="contact-method">
                  <span className="contact-method-label">LINKEDIN</span>

                  <a
                    href="https://www.linkedin.com/in/ridwan-abdoul-0b7a0a36a"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="contact-icon">in</span>
                    Mon profil LinkedIn
                    <span>↗</span>
                  </a>
                </div>

                <div className="contact-method">
                  <span className="contact-method-label">TÉLÉPHONE</span>

                  <a href="tel:+22871713442">
                    <span className="contact-icon">☎</span>
                    +228 71 71 34 42
                    <span>↗</span>
                  </a>
                </div>

                <div className="contact-coordinate">
                  <span>LOCATION</span>
                  <strong>{t.contact.location}</strong>
                </div>
              </div>
            </div>

            <div className="contact-bottom">
              <span>GEO × TECH × INNOVATION</span>
              <span>09°33'N / 01°11'E</span>
            </div>

            <footer className="site-footer">
              <p className="footer-description">{t.contact.footerText}</p>

              <div className="footer-bottom">
                <span>
                  © {new Date().getFullYear()} Abdoulaye Ridwan.{" "}
                  {t.contact.copyright}
                </span>

                <span>AR. — GEOTECH</span>
              </div>
            </footer>
          </section>
        )}
      </main>

      {/* NAVIGATION PRÉCÉDENT / SUIVANT */}
      <div className="slide-controls">
        <button
          type="button"
          className="slide-arrow"
          onClick={() => goToSlide(activeSlide - 1)}
          disabled={activeSlide === 0}
          aria-label="Diapositive précédente"
        >
          ←
        </button>

        <div className="slide-progress">
          <span className="slide-counter">
            {String(activeSlide + 1).padStart(2, "0")}
            <span> / 06</span>
          </span>

          <div className="progress-track">
            <div
              className="progress-value"
              style={{ width: `${((activeSlide + 1) / 6) * 100}%` }}
            ></div>
          </div>

          <span className="slide-name">{navigation[activeSlide].label}</span>
        </div>

        <button
          type="button"
          className="slide-arrow"
          onClick={() => goToSlide(activeSlide + 1)}
          disabled={activeSlide === 5}
          aria-label="Diapositive suivante"
        >
          →
        </button>
      </div>
    </div>
  );
}

export default App;
