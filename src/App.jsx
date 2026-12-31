// =====================================================
// 1. IMPORTATION
// =====================================================

import { useState, useEffect } from "react";
import "./App.css";

// =====================================================
// 2. TRADUCTIONS DU PORTFOLIO
// =====================================================

// Toutes les traductions sont regroupées ici.
// Pour ajouter une langue plus tard, nous ajouterons
// simplement un nouvel objet dans translations.

const translations = {
  fr: {
    nav: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      contact: "Contact",
      contactButton: "Parlons ensemble",
    },

    hero: {
      welcome: "Bienvenue sur mon portfolio",
      greeting: "Bonjour, je suis",
      title: "Étudiant en géographie",
      profession: "& Développeur Full Stack autodidacte",
      description:
        "Je construis des solutions numériques et j'explore les possibilités offertes par la technologie, la donnée et l'intelligence artificielle pour répondre à des problèmes concrets.",
      projectsButton: "Découvrir mes projets",
      contactButton: "Me contacter",
      universe: "MON UNIVERS",
      explore: "Explorer.",
      understand: "Comprendre.",
      build: "Construire.",
      geography: "Géographie",
      technology: "Technologie",
      innovation: "Innovation",
      location: "Basé au Togo 🇹🇬",
    },
  },

  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      contactButton: "Let's talk",
    },

    hero: {
      welcome: "Welcome to my portfolio",
      greeting: "Hello, I'm",
      title: "Geography student",
      profession: "& Self-taught Full Stack Developer",
      description:
        "I build digital solutions and explore the possibilities offered by technology, data, and artificial intelligence to solve real-world problems.",
      projectsButton: "Explore my projects",
      contactButton: "Contact me",
      universe: "MY WORLD",
      explore: "Explore.",
      understand: "Understand.",
      build: "Build.",
      geography: "Geography",
      technology: "Technology",
      innovation: "Innovation",
      location: "Based in Togo 🇹🇬",
    },
  },
};

// =====================================================
// 3. COMPOSANT PRINCIPAL
// =====================================================

function App() {
  // ---------------------------------------------------
  // 3.1 Gestion du thème clair et sombre
  // ---------------------------------------------------

  // On récupère le thème enregistré dans le navigateur.
  // Si aucun choix n'existe, on utilise le mode clair.
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "light";
  });

  // ---------------------------------------------------
  // 3.2 Gestion de la langue
  // ---------------------------------------------------

  // On récupère la langue enregistrée.
  // Le français est utilisé par défaut.
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("portfolio-language") || "fr";
  });

  // ---------------------------------------------------
  // 3.3 Gestion du menu mobile
  // ---------------------------------------------------

  const [menuOpen, setMenuOpen] = useState(false);

  // =====================================================
  // 4. APPLICATION ET SAUVEGARDE DU THÈME
  // =====================================================

  useEffect(() => {
    // Indique au CSS le thème sélectionné.
    document.documentElement.setAttribute("data-theme", theme);

    // Enregistre le thème dans le navigateur.
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Fonction qui inverse le thème actuel.
  function toggleTheme() {
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }

  // =====================================================
  // 5. APPLICATION ET SAUVEGARDE DE LA LANGUE
  // =====================================================

  useEffect(() => {
    // Met à jour l'attribut de langue de la page HTML.
    document.documentElement.lang = language;

    // Mémorise la langue choisie.
    localStorage.setItem("portfolio-language", language);
  }, [language]);

  // Cette variable récupère automatiquement les textes
  // correspondant à la langue actuellement sélectionnée.
  const t = translations[language];

  // =====================================================
  // 6. NAVIGATION
  // =====================================================

  // Les liens utilisent les traductions de la langue active.
  const navigation = [
    { label: t.nav.home, href: "#accueil" },
    { label: t.nav.about, href: "#apropos" },
    { label: t.nav.skills, href: "#competences" },
    { label: t.nav.projects, href: "#projets" },
    { label: t.nav.contact, href: "#contact" },
  ];

  // =====================================================
  // 7. AFFICHAGE DU PORTFOLIO
  // =====================================================

  return (
    <div className="portfolio">
      {/* ===============================================
          BARRE DE NAVIGATION
      =============================================== */}

      <header className="navbar">
        {/* Logo personnel */}
        <a href="#accueil" className="logo">
          AR<span>.</span>
        </a>

        {/* Liens de navigation */}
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

        {/* Actions : langue, thème et contact */}
        <div className="nav-actions">
          {/* Sélecteur de langue.
              value représente la langue actuellement choisie.
              onChange récupère la nouvelle langue sélectionnée. */}

          <select
            className="language-select"
            value={language}
            onChange={(event) => setLanguage(event.target.value)}
            aria-label="Choisir la langue"
            title="Choisir la langue"
          >
            <option value="fr">🇫🇷 FR</option>
            <option value="en">🇬🇧 EN</option>
          </select>

          {/* Bouton de changement de thème */}
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Activer le mode sombre"
                : "Activer le mode clair"
            }
            title={
              theme === "light"
                ? "Activer le mode sombre"
                : "Activer le mode clair"
            }
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          {/* Bouton de contact */}
          <a href="#contact" className="nav-contact">
            {t.nav.contactButton} <span>↗</span>
          </a>
        </div>

        {/* Bouton du menu mobile */}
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

      {/* ===============================================
          CONTENU PRINCIPAL
      =============================================== */}

      <main>
        {/* SECTION D'ACCUEIL */}
        <section className="hero-section" id="accueil">
          {/* PARTIE GAUCHE : PRÉSENTATION */}
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              {t.hero.welcome}
            </div>

            <p className="hero-intro">{t.hero.greeting}</p>

            <h1>
              Abdoulaye <span>Ridwan.</span>
            </h1>

            <h2>
              {t.hero.title}
              <br />
              {t.hero.profession}
            </h2>

            <p className="hero-description">{t.hero.description}</p>

            {/* Boutons d'action */}
            <div className="hero-buttons">
              <a href="#projets" className="primary-button">
                {t.hero.projectsButton} <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                {t.hero.contactButton}
              </a>
            </div>

            {/* Réseaux sociaux */}
            <div className="social-links">
              <a
                href="https://github.com/abdoulridwan2-commits"
                target="_blank"
                rel="noreferrer"
                aria-label="Mon GitHub"
              >
                <span className="social-icon">⌘</span>
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <span className="social-icon">in</span>
                LinkedIn
              </a>
            </div>
          </div>

          {/* PARTIE DROITE : BLOC VISUEL SANS PHOTO */}
          <div className="hero-visual">
            <div className="visual-card">
              <span className="visual-label">{t.hero.universe}</span>

              <div className="visual-main">
                <span className="visual-symbol">&lt;/&gt;</span>

                <h3>{t.hero.explore}</h3>
                <h3>{t.hero.understand}</h3>
                <h3>{t.hero.build}</h3>
              </div>

              <div className="visual-footer">
                <span>{t.hero.geography}</span>
                <span>{t.hero.technology}</span>
                <span>{t.hero.innovation}</span>
              </div>
            </div>

            <div className="floating-tag">{t.hero.location}</div>
          </div>
        </section>
      </main>
    </div>
  );
}

// =====================================================
// 8. EXPORTATION
// =====================================================

export default App;
