Rapport de Projet : Souk Digital (Marketplace Artisanat Marocain)

Table des Matières

Présentation du Projet

Architecture Technique

Fonctionnalités & Rôles

Installation et Exécution

Captures d'Écran et Démonstration

Limites Actuelles et Améliorations Futures

1. Présentation du Projet

Souk Digital est une application web de commerce électronique dédiée à la valorisation et à la vente de produits de l'artisanat marocain (Zellige, Tapis, Poterie, Maroquinerie).

L'objectif de cette version MVP (réalisée en 1 semaine) est de proposer une base claire, fonctionnelle et facile à présenter :

Parcours client complet (recherche, filtrage, fiche produit, panier, commande test).

Gestion simplifiée des rôles (Visiteur / Client, Artisan, Administrateur).

Persistance locale des données via Zustand et localStorage.

2. Architecture Technique
## Prérequis & Stack Technique

[![Next.js](https://img.shields.io/badge/Next.js%2015-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Zustand](https://img.shields.io/badge/Zustand-433E38?style=for-the-badge&logo=react)](https://zustand-demo.pmnd.rs/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Stripe](https://img.shields.io/badge/Stripe%20Test%20Mode-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)


Stack Utilisée

Framework : Next.js (App Router)

Gestion d'état : Zustand (avec middleware persist vers localStorage)

Interface & Style : Tailwind CSS + Lucide React

Paiement Test : Simulation locale intégrée + route API /api/checkout (Stripe Mode Test optionnel)

Structure des Dossiers

souk-digital/
├── README.md
├── captures/
│   ├── 01-architecture.png
│   ├── 02-catalogue-filtres.png
│   ├── 03-produit-detail.png
│   ├── 04-panier-paiement-test.png
│   ├── 05-espace-artisan.png
│   └── 06-admin-validation.png
├── package.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.mjs
└── src/
    ├── data/
    │   └── mockData.js
    ├── store/
    │   └── useStore.js
    ├── components/
    │   └── Navbar.jsx
    └── app/
        ├── layout.js
        ├── globals.css
        ├── page.js
        ├── product/[id]/page.js
        ├── cart/page.js
        ├── artisan/page.js
        ├── admin/page.js
        ├── success/page.js
        └── api/checkout/route.js



Schéma d'Architecture

+-------------------------------------------------------------------+
|                        Interface (Next.js App)                    |
|  Catalogue (/)  |  Produit (/product/[id])  |  Panier (/cart)    |
|  Artisan (/artisan)  |  Admin (/admin)  |  Confirmation (/success) |
+---------------------------------+---------------------------------+
                                  |
                                  v
+-------------------------------------------------------------------+
|                   État Global : Zustand + localStorage            |
|  role | products | artisans | cart | orders                       |
+---------------------------------+---------------------------------+
                                  |
             +--------------------+--------------------+
             | (Optionnel : Paiement Stripe Test)        | (Mode Test Rapide)
             v                                           v
+-------------------------+               +-------------------------+
| Route /api/checkout     |               | Simulation locale       |
| (Stripe Checkout)       |               | (Commande + Stock +     |
|                         |               |  Vidage Panier)         |
+-------------------------+               +-------------------------+



3. Fonctionnalités & Rôles

Sélecteur de Rôle (Navbar.jsx)

Permet de basculer facilement entre trois profils pour tester les parcours :

Visiteur / Client :

Consultation du catalogue et filtrage par recherche, catégorie, ville et prix maximum.

Affichage uniquement des produits liés aux artisans dont le statut est approved.

Consultation des détails d'un produit, ajout au panier, modification des quantités et passage d'une commande test.

Artisan :

Accès à /artisan pour ajouter un nouveau produit artisanal (titre, catégorie, ville, prix en MAD, stock).

Consultation de la liste des produits et du compteur de commandes.

Administrateur :

Accès à /admin pour consulter les indicateurs de test (total produits, commandes test, chiffre d'affaires test).

Validation (approved) ou rejet (rejected) des artisans.

4. Installation et Exécution

Installer les dépendances :

npm install



Lancer l'application en mode développement :

npm run dev



Ouvrir le navigateur sur :

http://localhost:3000



(Optionnel) Pour tester Stripe Checkout en mode test, ajouter STRIPE_SECRET_KEY=sk_test_... dans un fichier .env.local.

## 5. Captures d'Écran et Démonstration

### 5.1. Architecture Globale
Vue d'ensemble des interactions entre l'interface Next.js App Router, le store global Zustand (`localStorage`), la route `/api/checkout` et les modes de paiement test.

![Architecture Globale](captures/01-architecture.png)

### 5.2. Catalogue et Filtres (`/`)
Vue principale affichant les produits artisanaux filtrables par mot-clé, catégorie, ville et prix maximum.

![Catalogue et Filtres](captures/02-catalogue-filtres.png)

### 5.3. Détail Produit (`/product/[id]`)
Fiche détaillée présentant la description, la ville, l'artisan, le stock disponible et l'ajout au panier.

![Détail Produit](captures/03-produit-detail.png)

### 5.4. Panier et Paiement Test (`/cart`)
Gestion des quantités dans le panier et validation de commande en **Mode Test Rapide** ou via **Stripe Checkout (Test)**.

![Panier et Paiement Test](captures/04-panier-paiement-test.png)

### 5.5. Espace Artisan (`/artisan`)
Formulaire d'ajout d'un nouveau produit artisanal et suivi des produits et du stock.

![Espace Artisan](captures/05-espace-artisan.png)

### 5.6. Back-Office Administrateur (`/admin`)
Indicateurs de test et gestion de la validation des artisans (**Valider** / **Rejeter**).

![Back-Office Administrateur](captures/06-admin-validation.png)

6. Limites Actuelles et Améliorations Futures

Données locales : Les données initiales et les commandes sont stockées côté client (Zustand + localStorage) sans base de données distante.

Authentification : Le changement de rôle est simulé pour faciliter la démonstration ; une authentification réelle (ex. NextAuth / Supabase Auth) et une protection serveur des routes pourront être ajoutées par la suite.

Paiement & Webhooks : Intégration complète des webhooks Stripe et d'une base de données relationnelle (PostgreSQL / Prisma) pour un environnement de production.