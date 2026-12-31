// Importe l'outil de configuration de Vite.
import { defineConfig } from "vite";

// Active le support de React dans Vite.
import react from "@vitejs/plugin-react";

// Importe le plugin officiel de Tailwind CSS v4.
import tailwindcss from "@tailwindcss/vite";

// Configure les plugins utilisés par le projet.
export default defineConfig({
  plugins: [
    react(), // Permet à Vite de traiter les composants React.
    tailwindcss(), // Permet d'utiliser les classes Tailwind CSS.
  ],
});
