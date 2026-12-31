// =====================================================
// 1. IMPORTATION
// =====================================================

// useState est un Hook React qui permet de gérer les états.
// Ici, nous allons l'utiliser pour ouvrir et fermer le menu mobile.
import { useState } from "react";

// Importation du fichier CSS qui contient le design du portfolio.
import "./App.css";

// =====================================================
// 2. COMPOSANT PRINCIPAL
// =====================================================

function App() {
  // menuOpen représente l'état du menu mobile.
  // false = menu fermé au démarrage.
  // setMenuOpen permet de modifier cet état.
  const [menuOpen, setMenuOpen] = useState(false);

  // =====================================================
  // 3. DONNÉES DE NAVIGATION
  // =====================================================

  // Chaque objet représente un lien de navigation.
  // href indique la section vers laquelle le lien doit conduire.
  const navigation = [
    { label: "Accueil", href: "#accueil" },
    { label: "À propos", href: "#apropos" },
    { label: "Compétences", href: "#competences" },
    { label: "Projets", href: "#projets" },
    { label: "Contact", href: "#contact" },
  ];

  // =====================================================
  // 4. AFFICHAGE DE L'INTERFACE
  // =====================================================

  // return permet de retourner le JSX.
  // React utilise cette structure pour afficher la page.
  return (
    // Conteneur général du portfolio.
    <div className="portfolio">
      {/* =================================================
          5. BARRE DE NAVIGATION
      ================================================= */}

      <header className="navbar">
        {/* Logo personnel avec mes initiales. */}
        <a href="#accueil" className="logo">
          AR<span>.</span>
        </a>

        {/* Navigation principale.
            La classe active est ajoutée lorsque le menu mobile
            est ouvert. */}

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          {/* map() parcourt le tableau navigation.
              Pour chaque élément, React crée un lien. */}

          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              // Après un clic sur un lien, on ferme le menu mobile.
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Bouton de contact dans la navigation.
            Le caractère ↗ représente une flèche vers le haut. */}

        <a href="#contact" className="nav-contact">
          Parlons ensemble <span>↗</span>
        </a>

        {/* =================================================
            6. BOUTON DU MENU MOBILE
        ================================================= */}

        <button
          type="button"
          className="menu-toggle"
          // Inverse l'état du menu à chaque clic.
          onClick={() => setMenuOpen(!menuOpen)}
          // Informations utiles pour l'accessibilité.
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={menuOpen}
        >
          {/* Si le menu est ouvert, afficher ✕.
              Sinon, afficher ☰. */}
          {menuOpen ? "✕" : "☰"}
        </button>
      </header>

      {/* =================================================
          7. CONTENU PRINCIPAL
      ================================================= */}

      <main>
        {/* =================================================
            8. SECTION D'ACCUEIL
        ================================================= */}

        <section className="hero-section" id="accueil">
          {/* PARTIE GAUCHE : PRÉSENTATION */}

          <div className="hero-content">
            {/* Petit indicateur de bienvenue. */}
            <div className="availability">
              <span className="status-dot"></span>
              Bienvenue sur mon portfolio
            </div>

            {/* Texte d'introduction. */}
            <p className="hero-intro">Bonjour, je suis</p>

            {/* Nom et prénom.
                span permet de donner une couleur différente au prénom. */}
            <h1>
              Abdoulaye <span>Ridwan.</span>
            </h1>

            {/* Présentation de mon profil professionnel. */}
            <h2>
              Étudiant en géographie
              <br />& Développeur Full Stack autodidacte
            </h2>

            {/* Présentation de mes activités et intérêts. */}
            <p className="hero-description">
              Je construis des solutions numériques et j'explore les
              possibilités offertes par la technologie, la donnée et
              l'intelligence artificielle pour répondre à des problèmes
              concrets.
            </p>

            {/* =================================================
                9. BOUTONS D'ACTION
            ================================================= */}

            <div className="hero-buttons">
              {/* Bouton permettant de découvrir les projets.
                  La section projets sera construite plus tard. */}
              <a href="#projets" className="primary-button">
                Découvrir mes projets <span>↗</span>
              </a>

              {/* Bouton permettant d'accéder à la section contact. */}
              <a href="#contact" className="secondary-button">
                Me contacter
              </a>
            </div>

            {/* =================================================
                10. RÉSEAUX SOCIAUX
            ================================================= */}

            <div className="social-links">
              {/* Lien vers mon compte GitHub.
                  Le symbole ⌘ remplace temporairement l'icône. */}
              <a
                href="https://github.com/abdoulridwan2-commits"
                target="_blank"
                rel="noreferrer"
                aria-label="Mon GitHub"
              >
                <span className="social-icon">⌘</span>
                GitHub
              </a>

              {/* Lien vers LinkedIn.
                  Remplacer cette adresse par mon profil exact
                  lorsque celui-ci sera disponible. */}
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

          {/* =================================================
              11. BLOC VISUEL SANS PHOTO
          ================================================= */}

          {/* Ce bloc remplace volontairement une photo de profil.
              Il représente mon univers professionnel. */}

          <div className="hero-visual">
            <div className="visual-card">
              {/* Titre du bloc visuel. */}
              <span className="visual-label">MON UNIVERS</span>

              {/* Trois valeurs qui représentent mon approche. */}
              <div className="visual-main">
                <span className="visual-symbol">&lt;/&gt;</span>

                <h3>Explorer.</h3>
                <h3>Comprendre.</h3>
                <h3>Construire.</h3>
              </div>

              {/* Domaines d'intérêt. */}
              <div className="visual-footer">
                <span>Géographie</span>
                <span>Technologie</span>
                <span>Innovation</span>
              </div>
            </div>

            {/* Indication de localisation. */}
            <div className="floating-tag">Basé au Togo 🇹🇬</div>
          </div>
        </section>
      </main>
    </div>
  );
}

// =====================================================
// 12. EXPORTATION
// =====================================================

// Permet à main.jsx d'importer le composant App.
export default App;
