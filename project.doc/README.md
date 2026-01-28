#  AI & Machine Learning Explorer

## Description du Projet

Page web interactive et moderne sur l'Intelligence Artificielle et le Machine Learning, créée dans le cadre d'un travail pratique HTML-CSS avec JavaScript.

##  Fonctionnalités Implémentées

###  Exigences Minimales (TP)
-  **Header** avec photo centrée et titre H1 avec ombrage (text-shadow)
-  **QR Code** positionné avec CSS Position (fixed, top-right)
-  **Menu horizontal** avec 5 liens internes (sans puces, sans soulignement)
-  **Tableau comparatif** (5 colonnes, plusieurs lignes, header th)
-  **Bouton "Back to Top"** qui apparaît au scroll
-  **Bouton Email** pour contact direct
-  **Footer** avec copyright et ASCII art (élément `<pre>`)
-  **3 types de CSS** : externe (styles.css), interne (dans `<head>`), inline (peu utilisé)
-  **Éléments sémantiques HTML5** : header, nav, section, article, aside, main, footer
-  **Propriétés CSS avancées** : border-radius, box-shadow, text-shadow
-  **Mise en page moderne** : flexbox, grid, position, float

###  Fonctionnalités Bonus (Pour Excellente Note)

#### Design & Esthétique
-  **Thème cyberpunk/futuriste** cohérent et distinctif
-  **Typographie premium** : Orbitron (display), Poppins (body), Fira Code (code)
-  **Palette de couleurs dynamique** avec dégradés (cyan, magenta, violet)
-  **Effets de glow** et néon pour un style unique
-  **CSS Variables** pour thème cohérent et maintenable

#### Animations & Interactivité
-  **10+ animations CSS** personnalisées :
  - Fade-in, slide-in, float, pulse, gradient shift
  - Animations au scroll avec Intersection Observer
-  **Transitions fluides** sur tous les éléments interactifs
-  **Hover effects** élaborés (cartes, boutons, liens)
-  **Barres de progression animées** pour les technologies
-  **Parallax scrolling** sur le header
-  **Active state** automatique des liens de navigation

#### JavaScript Avancé
-  **Smooth scrolling** pour navigation fluide
-  **Intersection Observer** pour animations au scroll
-  **Back-to-top dynamique** (apparaît/disparaît selon position)
-  **Sticky navigation** avec effet au scroll
-  **Effet cursor glow** personnalisé
-  **Easter egg** : Code Konami (↑↑↓↓←→←→BA) pour effet Matrix
-  **Performance monitoring** dans la console

#### UX/UI Excellence
-  **100% Responsive** (mobile, tablette, desktop)
-  **Accessibilité** améliorée (alt, aria, contraste)
-  **Navigation intuitive** avec highlight de section active
-  **Micro-interactions** partout
-  **Icônes Font Awesome** pour clarté visuelle

##  Structure du Projet

```
projet-ai-ml/
│
├── index.html          # Page principale (structure HTML5)
├── styles.css          # CSS externe (design principal)
├── script.js           # JavaScript (interactivité)
└── README.md           # Ce fichier
```

##  Technologies Utilisées

- **HTML5** : Structure sémantique moderne
- **CSS3** : Animations, Grid, Flexbox, Variables CSS
- **JavaScript (ES6+)** : DOM manipulation, Observers, Events
- **Google Fonts** : Orbitron, Poppins, Fira Code
- **Font Awesome 6** : Icônes vectorielles
- **QR Code API** : Génération dynamique du QR code

##  Déploiement sur GitHub Pages

### 1. Créer un Repository GitHub
```bash
# Dans votre dossier de projet
git init
git add .
git commit -m "Initial commit - AI ML Explorer"
git branch -M main
git remote add origin https://github.com/VOTRE-USERNAME/ai-ml-explorer.git
git push -u origin main
```

### 2. Activer GitHub Pages
1. Allez sur votre repository GitHub
2. Settings → Pages
3. Source : Deploy from branch
4. Branch : main / (root)
5. Save

Votre site sera accessible à : `https://VOTRE-USERNAME.github.io/ai-ml-explorer/`

### 3. Mettre à jour le QR Code
Dans `index.html`, remplacez l'URL du QR Code (ligne ~63) :
```html
<img src="https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=https://VOTRE-USERNAME.github.io/ai-ml-explorer" 
     alt="QR Code vers GitHub">
```

##  Points Importants à Modifier

1. **Photo de profil** (ligne 57 de index.html) :
   - Remplacez l'URL par votre vraie photo
   - Ou téléchargez une image et mettez : `src="votre-photo.jpg"`

2. **Email** (ligne 241 de index.html) :
   - Remplacez `votre.email@example.com` par votre vrai email

3. **Copyright** (ligne 247 de index.html) :
   - Remplacez "Votre Nom" par votre vrai nom

4. **ASCII Art** (footer) :
   - Générez votre propre ASCII art sur https://patorjk.com/software/taag/
   - Choisissez police "Banner3" ou "Big"
   - Remplacez le contenu dans la balise `<pre class="ascii-art">`

5. **Liens sociaux** (footer) :
   - Ajoutez vos vrais liens GitHub, LinkedIn, Twitter

##  Critères d'Excellence Respectés

### Design (30%)
-  Cohérence visuelle totale
-  Palette de couleurs distinctive
-  Typographie professionnelle
-  Espacement et alignement parfaits

### Technique (40%)
-  Code HTML5 sémantique et valide
-  CSS organisé avec variables
-  JavaScript modulaire et commenté
-  Performance optimisée
-  Responsive design complet

### Créativité (20%)
-  Thème original et mémorable
-  Animations créatives
-  Easter egg amusant
-  Attention aux détails

### Contenu (10%)
-  Contenu substantiel et pertinent
-  Structuration logique
-  Informations techniques correctes

##  Palette de Couleurs

```css
--primary-color: #00f7ff    /* Cyan néon */
--secondary-color: #ff00ff   /* Magenta */
--accent-color: #7c3aed      /* Violet */
--dark-bg: #0a0a1e          /* Bleu très foncé */
--darker-bg: #050510        /* Presque noir */
```

##  Ressources Utilisées

- [MDN Web Docs](https://developer.mozilla.org/) - Documentation HTML/CSS/JS
- [Google Fonts](https://fonts.google.com/) - Typographie
- [Font Awesome](https://fontawesome.com/) - Icônes
- [QR Code API](https://goqr.me/api/) - Génération QR codes
- [CSS-Tricks](https://css-tricks.com/) - Techniques CSS avancées

##  Conseils pour Présentation

1. **Démontrez les interactions** : Scrollez, hovez, cliquez partout
2. **Montrez le code** : Expliquez 2-3 techniques CSS/JS utilisées
3. **Testez le responsive** : Ouvrez les DevTools et changez la taille
4. **Partagez l'Easter egg** : Code Konami pour impressionner! 
5. **Mesurez la performance** : Ouvrez la console pour voir les logs

##  Contact

**Votre Nom**
-  Email :khatmibasma2223@example.com
-  GitHub : [github.com/votre-username](https://github.com/votre-username)
- 🔗 LinkedIn : [Basma Khatmi](https://www.linkedin.com/in/basma-khatmi-020419387)


