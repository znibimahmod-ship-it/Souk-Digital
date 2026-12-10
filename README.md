# Rapport de Projet : Souk Digital (Marketplace Artisanat Marocain)

## Table des Matières
- [1. Présentation du Projet](#1-présentation-du-projet)
- [2. Architecture Technique](#2-architecture-technique)
- [3. Fonctionnalités & Rôles](#3-fonctionnalités--rôles)
- [4. Installation et Exécution](#4-installation-et-exécution)
- [5. Captures d'Écran et Démonstration](#5-captures-décran-et-démonstration)
- [6. Limites Actuelles et Améliorations Futures](#6-limites-actuelles-et-améliorations-futures)

---

## 1. Présentation du Projet

**Souk Digital** est une application web de commerce électronique dédiée à la valorisation et à la vente de produits de l'artisanat marocain (**Zellige**, **Tapis**, **Poterie**, **Maroquinerie**).

L'objectif de cette version MVP (réalisée en 1 semaine) est de proposer une base claire, fonctionnelle et facile à présenter :
- Parcours client complet (recherche, filtrage, fiche produit, panier, commande test).
- Gestion simplifiée des rôles (Visiteur / Client, Artisan, Administrateur).
- Persistance locale des données via Zustand et `localStorage`.

---

## 2. Architecture Technique
## Prérequis & Stack Technique

[![Next.js](https://img.shields.io/badge/Next.js%2015-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React%2019-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Zustand](https://img.shields.io/badge/Zustand-433E38?style=for-the-badge&logo=react)](https://zustand-demo.pmnd.rs/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Stripe](https://img.shields.io/badge/Stripe%20Test%20Mode-635BFF?style=for-the-badge&logo=stripe&logoColor=white)](https://stripe.com/)
[![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)](https://git-scm.com/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)

### Stack Utilisée
- **Framework** : Next.js (App Router)
- **Gestion d'état** : Zustand (avec middleware `persist` vers `localStorage`)
- **Interface & Style** : Tailwind CSS + Lucide React
- **Paiement Test** : Simulation locale intégrée + route API `/api/checkout` (Stripe Mode Test optionnel)

### 📁 Structure des dossiers

```text
souk-digital/
│
├── README.md
├── package.json
├── next.config.mjs
├── tailwind.config.js
├── postcss.config.mjs
│
├── captures/
│   ├── 01-architecture.png
│   ├── 02-catalogue-filtres.png
│   ├── 03-produit-detail.png
│   ├── 04-panier-paiement-test.png
│   ├── 05-espace-artisan.png
│   ├── 06-admin-validation.png
│   └── 07-Architecture.png
│
└── src/
    │
    ├── data/
    │   └── mockData.js
    │
    ├── store/
    │   └── useStore.js
    │
    ├── components/
    │   └── Navbar.jsx
    │
    └── app/
        ├── layout.js
        ├── globals.css
        ├── page.js
        │
        ├── product/
        │   └── [id]/
        │       └── page.js
        │
        ├── cart/
        │   └── page.js
        │
        ├── artisan/
        │   └── page.js
        │
        ├── admin/
        │   └── page.js
        │
        ├── success/
        │   └── page.js
        │
        └── api/
            └── checkout/
                └── route.js
```

### Schéma d'Architecture

![Schéma d'Architecture](captures/07-Architecture.png)

---

## 3. Fonctionnalités & Rôles

### Sélecteur de Rôle (`Navbar.jsx`)
Permet de basculer facilement entre trois profils pour tester les parcours :

- **Visiteur / Client** :
  - Consultation du catalogue et filtrage par recherche, catégorie, ville et prix maximum.
  - Affichage uniquement des produits liés aux artisans dont le statut est `approved`.
  - Consultation des détails d'un produit, ajout au panier, modification des quantités et passage d'une commande test.
- **Artisan** :
  - Accès à `/artisan` pour ajouter un nouveau produit artisanal (titre, catégorie, ville, prix en MAD, stock).
  - Consultation de la liste des produits et du compteur de commandes.
- **Administrateur** :
  - Accès à `/admin` pour consulter les indicateurs de test (total produits, commandes test, chiffre d'affaires test).
  - Validation (`approved`) ou rejet (`rejected`) des artisans.

---

## 4. Installation et Exécution

1. **Installer les dépendances :**

npm install

2. **Lancer l'application en mode développement :**

npm run dev

3. **Ouvrir le navigateur sur :**

http://localhost:3000

*(Optionnel)* Pour tester Stripe Checkout en mode test, ajouter `STRIPE_SECRET_KEY=sk_test_...` dans un fichier `.env.local`.

---

## 5. Captures d'Écran et Démonstration

### 5.1. Architecture Globale
Vue d'ensemble des interactions entre l'interface Next.js App Router, le store global Zustand (`localStorage`), la route `/api/checkout` et les modes de paiement test.

![Architecture Globale](captures/01-architecture.png)

// src/store/useStore.js

```
"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { initialProducts, initialArtisans } from "@/data/mockData";

export const useStore = create(
  persist(
    (set, get) => ({
      role: "client",

      setRole: (role) => set({ role }),

      products: initialProducts,
      artisans: initialArtisans,

      cart: [],
      orders: [],
    }),
    { name: "souk-digital-storage" }
  )
);
```

### 5.2. Catalogue et Filtres (`/`)
Vue principale affichant les produits artisanaux filtrables par mot-clé, catégorie, ville et prix maximum.

![Catalogue et Filtres](captures/02-catalogue-filtres.png)

// src/app/page.js

```
const approvedIds = artisans.filter((a) => a.status === "approved").map((a) => a.id);

const filtered = products.filter((p) => {
  const isApproved = approvedIds.includes(p.artisanId);
  const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
  const matchCat = category === "Tous" || p.category === category;
  const matchCity = city === "Toutes" || p.city === city;
  const matchPrice = p.price <= maxPrice;
  return isApproved && matchSearch && matchCat && matchCity && matchPrice;
});

```

### 5.3. Détail Produit (`/product/[id]`)
Fiche détaillée présentant la description, la ville, l'artisan, le stock disponible et l'ajout au panier.

![Détail Produit](captures/03-produit-detail.png)

// src/app/product/[id]/page.js

```

<button
  disabled={product.stock === 0}
  onClick={() => {
    addToCart(product);
    router.push("/cart");
  }}
  className="bg-amber-800 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-amber-700 disabled:bg-stone-300"
>
  Ajouter et commander
</button>

```

### 5.4. Panier et Paiement Test (`/cart`)
Gestion des quantités dans le panier et validation de commande en **Mode Test Rapide** ou via **Stripe Checkout (Test)**.

![Panier et Paiement Test](captures/04-panier-paiement-test.png)

// src/app/api/checkout/route.js

```

import { NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ error: "STRIPE_SECRET_KEY manquante dans .env.local" }, { status: 400 });
    }
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { items } = await req.json();
    const origin = req.headers.get("origin") || "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: items.map((item) => ({
        price_data: {
          currency: "mad",
          product_data: { name: item.title },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })),
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

```

### 5.5. Espace Artisan (`/artisan`)
Formulaire d'ajout d'un nouveau produit artisanal et suivi des produits et du stock.

![Espace Artisan](captures/05-espace-artisan.png)

// src/app/artisan/page.js

```

addProduct({
  title,
  category,
  city,
  price: Number(price),
  stock: Number(stock),
  image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&q=80",
  description: "Création artisanale ajoutée depuis l'espace artisan.",
});

```

### 5.6. Back-Office Administrateur (`/admin`)
Indicateurs de test et gestion de la validation des artisans (**Valider** / **Rejeter**).

![Back-Office Administrateur](captures/06-admin-validation.png)

// src/app/admin/page.js

```

<button
  onClick={() => updateArtisanStatus(artisan.id, "approved")}
  className="bg-emerald-600 text-white px-3 py-1 rounded text-xs"
>
  Valider
</button>
<button
  onClick={() => updateArtisanStatus(artisan.id, "rejected")}
  className="bg-red-600 text-white px-3 py-1 rounded text-xs"
>
  Rejeter
</button>

```

---

## 6. Limites Actuelles et Améliorations Futures

- **Données locales** : Les données initiales et les commandes sont stockées côté client (Zustand + `localStorage`) sans base de données distante.
- **Authentification** : Le changement de rôle est simulé pour faciliter la démonstration ; une authentification réelle (ex. NextAuth / Supabase Auth) et une protection serveur des routes pourront être ajoutées par la suite.
- **Paiement & Webhooks** : Intégration complète des webhooks Stripe et d'une base de données relationnelle (PostgreSQL / Prisma) pour un environnement de production.
