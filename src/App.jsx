// =====================================================
// 1. IMPORTATION
// =====================================================

// useState gère les données qui changent dans le composant.
// useEffect permet d'exécuter une action après le rendu React.
import { useState, useEffect } from "react";

import "./App.css";

// =====================================================
// 2. COMPOSANT PRINCIPAL
// =====================================================

function App() {
  // On récupère le dernier thème choisi dans le navigateur.
  // Si aucun thème n'a été enregistré, on utilise le mode clair.
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("portfolio-theme") || "light";
  });

  // Gère l'ouverture et la fermeture du menu mobile.
  const [menuOpen, setMenuOpen] = useState(false);

  // =====================================================
  // 3. GESTION DU THÈME
  // =====================================================

  // useEffect s'exécute lorsque le thème change.
  useEffect(() => {
    // On ajoute le thème choisi à la balise HTML.
    // Le CSS pourra ainsi détecter le mode clair ou sombre.
    document.documentElement.setAttribute("data-theme", theme);

    // On mémorise le choix dans le navigateur.
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  // Cette fonction inverse le thème actuel.
  function toggleTheme() {
    // Si le thème est clair, on passe au sombre.
    // Sinon, on revient au thème clair.
    setTheme((currentTheme) => (currentTheme === "light" ? "dark" : "light"));
  }

  // =====================================================
  // 4. LIENS DE NAVIGATION
  // =====================================================

  const navigation = [
    { label: "Accueil", href: "#accueil" },
    { label: "À propos", href: "#apropos" },
    { label: "Compétences", href: "#competences" },
    { label: "Projets", href: "#projets" },
    { label: "Contact", href: "#contact" },
  ];

  // =====================================================
  // 5. AFFICHAGE DE L'INTERFACE
  // =====================================================

  return (
    <div className="portfolio">
      {/* BARRE DE NAVIGATION */}
      <header className="navbar">
        {/* Logo personnel */}
        <a href="#accueil" className="logo">
          AR<span>.</span>
        </a>

        {/* Liens de navigation */}
        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions à droite de la navigation */}
        <div className="nav-actions">
          {/* Bouton pour changer le thème */}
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
            {/* ☾ en mode clair, ☀ en mode sombre */}
            {theme === "light" ? "☾" : "☀"}
          </button>

          {/* Bouton de contact */}
          <a href="#contact" className="nav-contact">
            Parlons ensemble <span>↗</span>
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

      {/* CONTENU PRINCIPAL */}
      <main>
        {/* SECTION D'ACCUEIL */}
        <section className="hero-section" id="accueil">
          {/* PARTIE GAUCHE : PRÉSENTATION */}
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Bienvenue sur mon portfolio
            </div>

            <p className="hero-intro">Bonjour, je suis</p>

            <h1>
              Abdoulaye <span>Ridwan.</span>
            </h1>

            <h2>
              Étudiant en géographie
              <br />& Développeur Full Stack autodidacte
            </h2>

            <p className="hero-description">
              Je construis des solutions numériques et j'explore les
              possibilités offertes par la technologie, la donnée et
              l'intelligence artificielle pour répondre à des problèmes
              concrets.
            </p>

            {/* Boutons d'action */}
            <div className="hero-buttons">
              <a href="#projets" className="primary-button">
                Découvrir mes projets <span>↗</span>
              </a>

              <a href="#contact" className="secondary-button">
                Me contacter
              </a>
            </div>

            {/* Liens vers les réseaux sociaux */}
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
              <span className="visual-label">MON UNIVERS</span>

              <div className="visual-main">
                <span className="visual-symbol">&lt;/&gt;</span>

                <h3>Explorer.</h3>
                <h3>Comprendre.</h3>
                <h3>Construire.</h3>
              </div>

              <div className="visual-footer">
                <span>Géographie</span>
                <span>Technologie</span>
                <span>Innovation</span>
              </div>
            </div>

            <div className="floating-tag">Basé au Togo 🇹🇬</div>
          </div>
        </section>
      </main>
    </div>
  );
}

// =====================================================
// 6. EXPORTATION DU COMPOSANT
// =====================================================

export default App;
