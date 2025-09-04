# StellarCanvas - Portfolio Créatif & Artistique

## Description

StellarCanvas est un portfolio créatif multi-pages conçu pour présenter des créations artistiques et des services créatifs. Ce site vitrine offre une expérience utilisateur immersive avec des animations élégantes et une interface moderne optimisée pour tous les appareils.

## Structure du Projet

```
/
├── index.html          # Page d'accueil avec hero immersif
├── gallery.html        # Galerie de projets avec animations hover
├── contact.html        # Formulaire de contact et coordonnées
├── alerts.html         # Démonstration des composants alertes
├── styles.css          # Styles globaux et composants
├── app.js              # Animations et interactions
└── README.md           # Documentation
```

### Pages et Sections

**index.html** - Page d'accueil
- Hero immersif avec call-to-action
- Présentation des services créatifs
- Témoignages clients
- Section CTA finale

**gallery.html** - Galerie créative
- Hero compact
- Grille de projets avec effets hover animés
- Bloc CTA contact

**contact.html** - Contact professionnel
- Formulaire de contact statique
- Informations de contact et coordonnées
- Carte de localisation statique

**alerts.html** - Composants UI
- Démonstration des 4 types d'alertes
- Version interactive avec génération dynamique
- Tests d'accessibilité

## Tokens CSS

Le design system utilise des propriétés CSS personnalisées pour une cohérence visuelle :

### Couleurs
- `--bg` : Couleur de fond principale
- `--fg` : Couleur de texte principale
- `--accent` : Couleur d'accent (bleu indigo)
- `--secondary` : Couleur de texte secondaire
- `--muted` : Couleur de fond atténuée

### Tokens Visuels
- `--radius` : Rayon de bordure (12px)
- `--shadow` : Ombre portée standard
- Variables pour success, info, warning, error

### Espacement
- Système d'espacement basé sur 8px
- Variables de --space-1 à --space-24

## Design System

### Composants Principaux

**Navigation**
- Navbar responsive avec menu hamburger mobile
- Navigation accessible au clavier
- Support des readers d'écran

**Boutons**
- Variants : primary, outline, success, info, warning, error
- États hover avec micro-animations
- Accessibilité complète

**Cards**
- Cartes de services et témoignages
- Effets hover subtils
- Grille responsive

**Alertes**
- 4 types : succès, info, avertissement, erreur
- Support aria-live pour l'accessibilité
- Dismiss automatique et manuel

## Animations Décoratives

Le JavaScript se limite strictement aux animations et interactions visuelles :

### Animations Incluses
- **Fade-in** : Animation d'entrée du hero au chargement
- **Scroll Reveal** : Révélation progressive des éléments au scroll
- **Smooth Scroll** : Navigation fluide entre les sections
- **Hover Effects** : Micro-interactions sur les cards et boutons
- **Mobile Menu** : Animation d'ouverture/fermeture

### Fonctionnalités Interactives
- Navigation responsive avec menu hamburger
- Génération dynamique d'alertes (page alerts)
- Gestion du focus pour l'accessibilité
- Support des préférences de mouvement réduit

## Accessibilité WCAG AA

- **Navigation au clavier** : Tous les éléments interactifs
- **Screen readers** : Labels aria et rôles appropriés
- **Contrastes** : Respect des ratios minimum 4.5:1
- **Focus visible** : Indicateurs clairs pour tous les éléments
- **Responsive** : Support mobile complet
- **Motion** : Respect des préférences `prefers-reduced-motion`

## Mode Sombre Automatique

Le site détecte automatiquement les préférences système via `@media (prefers-color-scheme: dark)` et ajuste :
- Palette de couleurs inversée
- Conservation de la lisibilité
- Maintien des contrastes appropriés

## Responsive Mobile-First

- **Mobile** (<768px) : Layout en colonne, menu hamburger
- **Tablet** (768-1024px) : Grilles 2 colonnes
- **Desktop** (>1024px) : Grilles 3 colonnes, layout complexe

## SEO Optimisé

- Balises meta complètes pour chaque page
- Données structurées Open Graph
- Hiérarchie sémantique H1-H6
- Alt text descriptifs pour toutes les images
- URLs descriptives et titres optimisés

## Limitations

Conformément aux spécifications, le JavaScript est volontairement limité :

❌ **Fonctionnalités Interdites**
- Appels d'API externes
- Gestion du stockage local/session
- Validation de formulaires côté client
- Manipulation de données utilisateur

✅ **Fonctionnalités Autorisées**
- Animations et transitions CSS/JS
- Navigation et interactions UI
- Gestion de l'accessibilité
- Effets visuels décoratifs

## Technologies

- **HTML5** sémantique avec structure accessible
- **CSS3** moderne avec propriétés personnalisées
- **JavaScript ES6+** pour les animations uniquement
- **Vite** comme serveur de développement
- **Inter** comme famille de police

---

**Note** : Ce portfolio est conçu comme un site vitrine statique avec animations décoratives. Pour des fonctionnalités avancées (envoi de formulaires, CMS, etc.), une intégration backend sera nécessaire.