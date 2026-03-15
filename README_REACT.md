# Lolobo - Site Vitrine React

Site vitrine pour le village de Lolobo transformé en Single Page Application React.

## 🏗️ Architecture

```
src/
├── components/
│   ├── Navbar.jsx       # Navigation principale
│   ├── Hero.jsx         # Section hero plein écran
│   ├── History.jsx      # Section histoire
│   ├── Geography.jsx    # Section géographie
│   ├── Culture.jsx      # Section culture (masonry)
│   ├── Gallery.jsx      # Galerie horizontale
│   ├── Development.jsx  # Section projets + CTA
│   └── Footer.jsx       # Pied de page
│
├── assets/
│   └── images/          # Images du site
│
├── styles/
│   └── global.css       # Styles globaux + Tailwind
│
├── App.jsx              # Composant principal
└── main.jsx             # Point d'entrée React
```

## 🚀 Installation

### 1. Installer les dépendances

**Note:** Si vous rencontrez des problèmes avec PowerShell, exécutez d'abord:
```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```

Puis installez les dépendances:
```bash
npm install
```

### 2. Lancer le serveur de développement

```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

### 3. Build pour la production

```bash
npm run build
```

## 🎨 Technologies

- **React** - Bibliothèque UI
- **Vite** - Build tool
- **Tailwind CSS** - Framework CSS
- **Google Fonts** - Inter & Playfair Display
- **Material Symbols** - Icônes

## 📝 Configuration Tailwind

Le fichier `tailwind.config.js` contient les couleurs personnalisées du thème:

- `primary`: #1f4d39 (Vert Baoulé)
- `ocre`: #c68a4b (Ocre)
- `sand`: #e5d3b3 (Sable)
- `background-light`: #f6f8f7
- `background-dark`: #151d1a

## 🌐 Fonctionnalités

✅ Design fidèle à la page HTML originale
✅ Architecture React modulaire
✅ Mode sombre activé par défaut
✅ Responsive design (mobile-first)
✅ Animations et transitions fluides
✅ Navigation par ancres (#histoire, #geographie, etc.)

## 📦 Structure des composants

Chaque section de la page HTML a été convertie en composant React indépendant:

- **Navbar**: Navigation fixe avec liens d'ancrage
- **Hero**: Section d'accueil plein écran avec image de fond
- **History**: Grille 2 colonnes avec texte et image
- **Geography**: Carte interactive avec informations
- **Culture**: Grille masonry avec images
- **Gallery**: Carrousel horizontal scrollable
- **Development**: Cartes de projets + CTA
- **Footer**: Pied de page avec liens

## 🎯 Prochaines étapes

Pour améliorer le site, vous pouvez:

1. Ajouter des images locales dans `src/assets/images/`
2. Implémenter la navigation mobile (menu hamburger)
3. Ajouter des animations au scroll (AOS, Framer Motion)
4. Créer un système de routing avec React Router
5. Ajouter un formulaire de contact fonctionnel

## 📄 Licence

© 2024 Lolobo - Tous droits réservés
