# Rapport de Projet : Souk Digital (Marketplace Artisanat Marocain)

## Table des Matières
- [1. Présentation du Projet](#1-présentation-du-projet)
- [2. Architecture Technique & Stack](#2-architecture-technique--stack)
- [3. Fonctionnalités & Rôles](#3-fonctionnalités--rôles)
- [4. Installation et Exécution](#4-installation-et-exécution)
- [5. Captures d'Écran et Démonstration](#5-captures-décran-et-démonstration)
- [6. Limites Actuelles et Améliorations Futures](#6-limites-actuelles-et-améliorations-futures)

---

## 1. Présentation du Projet

**Souk Digital** est une application web de commerce électronique dédiée à la valorisation et à la vente de produits de l'artisanat marocain (**Zellige**, **Tapis**, **Poterie**, **Maroquinerie**).

L'objectif de cette version MVP (réalisée en 1 semaine) est de proposer une base claire, fonctionnelle et facile à présenter :
- **Parcours client complet** : recherche, filtrage, fiche produit, panier, commande test.
- **Gestion simplifiée des rôles** : Visiteur / Client, Artisan, Administrateur.
- **Persistance locale des données** : via Zustand et `localStorage`.

---

## 2. Architecture Technique & Stack

### Technologies Utilisées

[![Next.js](https://img.shields.io/badge/Next.js%2015-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Zustand](https://img.shields.io/badge/Zustand-433E38?style=for-the-badge&logo=react)](https://zustand-demo.pmnd.rs/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Stripe](https://img.shields.io/badge/Stripe%20Test%20Mode-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)

- **Framework** : Next.js (App Router)
- **Gestion d'état** : Zustand (avec middleware `persist` vers `localStorage`)
- **Interface & Style** : Tailwind CSS + Lucide React
- **Paiement Test** : Simulation locale intégrée + route API `/api/checkout` (Stripe Mode Test optionnel)

### Structure des Dossiers

```text
souk-digital/
├── README.md
├── generate_captures.py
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
