Rapport de Projet : Souk Digital (Marketplace Artisanat Marocain)

Table des Matières

1. Présentation du Projet

2. Architecture Technique & Stack

Badges & Technologies Utilisées

Schéma d'Architecture

Structure des Dossiers

3. Prérequis

4. Partie Front-end

Store Zustand & Persistance (localStorage)

Sélecteur de Rôle (Navbar.jsx)

Catalogue et Filtres (/)

Détail Produit (/product/[id])

Panier et Paiement Test (/cart & /success)

Espace Artisan (/artisan)

Back-Office Administrateur (/admin)

5. Partie Back-end

Route Handler /api/checkout (Stripe Mode Test & Simulation)

Gestion des Commandes, du Stock et de la Validation

6. Installation, Exécution et Synchronisation Git

7. Captures d'Écran et Démonstration

8. Limites Actuelles et Améliorations Futures

1. Présentation du Projet

Souk Digital est une application web de commerce électronique dédiée à la valorisation et à la vente de produits de l'artisanat marocain (Zellige, Tapis, Poterie, Maroquinerie).

L'objectif de cette version MVP (réalisée en 1 semaine) est de proposer une base claire, fonctionnelle et facile à présenter :

Parcours client complet : recherche par mot-clé, filtrage par catégorie, ville et prix maximum, consultation de la fiche produit, gestion du panier et validation d'une commande test.

Gestion simplifiée des rôles : bascule rapide entre Visiteur / Client, Artisan et Administrateur.

Persistance locale des données : gestion d'état centralisée via Zustand et persistance automatique dans localStorage.

Paiement test : simulation locale intégrée accompagnée d'une route API /api/checkout (Stripe Mode Test optionnel).

2. Architecture Technique & Stack

Badges & Technologies Utilisées

Framework : Next.js (App Router)

Gestion d'état : Zustand (avec middleware persist vers localStorage)

Interface & Style : Tailwind CSS + Lucide React

Paiement Test : Simulation locale intégrée + route API /api/checkout (Stripe Mode Test optionnel)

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



Structure des Dossiers

souk-digital/
├── README.md
├── generate_captures.py
├── captures/
│   ├── 01-architecture.png
│   ├── 02-catalogue-filtres.png
│   ├── 03-produit-detail.png
│   ├── 04-panier-paiement-test.png
│   ├── 05-espace-artisan.png
│   ├── 06-admin-validation.png
│   └── 07-Architecture.png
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



3. Prérequis

Node.js (version LTS recommandée) et npm installés sur la machine.

Git configuré en local et un dépôt GitHub (znibimahmod-ship-it/Souk-Digital).

(Optionnel) Une clé secrète Stripe en mode test (STRIPE_SECRET_KEY=sk_test_...) dans un fichier .env.local pour tester la session Stripe Checkout.

(Optionnel) Python 3 avec la bibliothèque Pillow (pip install pillow) pour régénérer les visuels via generate_captures.py.

4. Partie Front-end

Store Zustand & Persistance (localStorage)

Le store global (src/store/useStore.js) centralise le rôle actif (role), les produits (products), les artisans (artisans), le panier (cart) et les commandes (orders), tout en synchronisant l'état avec localStorage.

// src/store/useStore.js
import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useStore = create(
  persist(
    (set) => ({
      role: "client", // "client" | "artisan" | "admin"
      cart: [],
      orders: [],
      setRole: (role) => set({ role }),
      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find((item) => item.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, qty: item.qty + 1 } : item
              ),
            };
          }
          return { cart: [...state.cart, { ...product, qty: 1 }] };
        }),
    }),
    { name: "souk-digital-storage" }
  )
);



Sélecteur de Rôle (Navbar.jsx)

Permet de basculer facilement entre trois profils pour tester les parcours :

Visiteur / Client : navigation dans le catalogue, filtrage, fiche produit, panier et commande test.

Artisan : accès à /artisan pour ajouter des produits et suivre leur stock ainsi que les commandes.

Administrateur : accès à /admin pour suivre les indicateurs de test et valider (approved) ou rejeter (rejected) les artisans.

Catalogue et Filtres (/)

Vue principale affichant uniquement les produits liés aux artisans dont le statut est approved, avec filtrage par mot-clé, catégorie, ville et prix maximum.

// src/app/page.js
const visibleProducts = products.filter((p) => {
  const artisan = artisans.find((a) => a.id === p.artisanId);
  const isApproved = artisan?.status === "approved";
  const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
  const matchCategory = category === "all" || p.category === category;
  const matchCity = city === "all" || p.city === city;
  const matchPrice = p.price <= maxPrice;
  return isApproved && matchSearch && matchCategory && matchCity && matchPrice;
});



Détail Produit (/product/[id])

Fiche détaillée présentant la description, la ville, l'artisan, le stock disponible et le bouton d'ajout au panier.

// src/app/product/[id]/page.js
<button
  onClick={() => addToCart(product)}
  disabled={product.stock <= 0}
  className="bg-amber-800 text-white px-4 py-2 rounded disabled:opacity-50"
>
  {product.stock > 0 ? "Ajouter au panier" : "Rupture de stock"}
</button>



Panier et Paiement Test (/cart & /success)

Gestion des quantités dans le panier, calcul du total et validation de commande en Mode Test Rapide ou via Stripe Checkout (Test) avant redirection vers /success.

// src/app/cart/page.js
async function handleCheckout() {
  const res = await fetch("/api/checkout", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: cart }),
  });
  const data = await res.json();
  if (data.ok) {
    clearCart();
  }
}



Espace Artisan (/artisan)

Formulaire d'ajout d'un nouveau produit artisanal (titre, catégorie, ville, prix en MAD, stock) et suivi des produits et commandes.

// src/app/artisan/page.js
function handleCreateProduct(e) {
  e.preventDefault();
  addProduct({
    title,
    category,
    city,
    price: Number(price),
    stock: Number(stock),
  });
}



Back-Office Administrateur (/admin)

Indicateurs de test (total produits, commandes test, chiffre d'affaires test) et gestion de la validation des artisans (Valider / Rejeter).

// src/app/admin/page.js
<div className="flex gap-2">
  <button onClick={() => updateArtisanStatus(artisan.id, "approved")}>
    Valider
  </button>
  <button onClick={() => updateArtisanStatus(artisan.id, "rejected")}>
    Rejeter
  </button>
</div>



5. Partie Back-end

Route Handler /api/checkout (Stripe Mode Test & Simulation)

La route serveur Next.js (src/app/api/checkout/route.js) reçoit les articles du panier, calcule le montant total et prépare la réponse de paiement test (avec prise en charge optionnelle de STRIPE_SECRET_KEY en mode test).

// src/app/api/checkout/route.js
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { items = [] } = await req.json();
    const totalMad = items.reduce(
      (acc, item) => acc + Number(item.price || 0) * Number(item.qty || 1),
      0
    );

    return NextResponse.json({
      ok: true,
      mode: process.env.STRIPE_SECRET_KEY ? "stripe-test" : "local-test",
      totalMad,
      redirectUrl: "/success",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Erreur lors de l'initialisation du paiement test" },
      { status: 400 }
    );
  }
}



Gestion des Commandes, du Stock et de la Validation

Stock & Commandes : lors d'une commande test, les quantités commandées sont prises en compte, une commande est ajoutée à l'historique et le panier est vidé.

Modération des artisans : le statut d'un artisan (pending, approved, rejected) contrôle directement la visibilité de ses produits dans le catalogue public.

6. Installation, Exécution et Synchronisation Git

Installer les dépendances :

npm install



Lancer l'application en mode développement :

npm run dev



Ouvrir le navigateur sur :

http://localhost:3000



(Optionnel) Pour tester Stripe Checkout en mode test, ajouter STRIPE_SECRET_KEY=sk_test_... dans .env.local.

Synchroniser le projet avec Git et GitHub :

git add .
git commit -m "docs: complete README report with badges and captures"
git push -u origin main



(Si un rebase ou un conflit survient lors d'un git pull --rebase origin main, corriger le fichier concerné puis exécuter git add . suivi de git rebase --continue et git push -u origin main).

7. Captures d'Écran et Démonstration

7.1. Architecture Globale

Vue d'ensemble des interactions entre l'interface Next.js App Router, le store global Zustand (localStorage), la route /api/checkout et les modes de paiement test.

7.2. Catalogue et Filtres (/)

Vue principale affichant les produits artisanaux filtrables par mot-clé, catégorie, ville et prix maximum.

7.3. Détail Produit (/product/[id])

Fiche détaillée présentant la description, la ville, l'artisan, le stock disponible et l'ajout au panier.

7.4. Panier et Paiement Test (/cart)

Gestion des quantités dans le panier et validation de commande en Mode Test Rapide ou via Stripe Checkout (Test).

7.5. Espace Artisan (/artisan)

Formulaire d'ajout d'un nouveau produit artisanal et suivi des produits et du stock.

7.6. Back-Office Administrateur (/admin)

Indicateurs de test et gestion de la validation des artisans (Valider / Rejeter).

7.7. Schéma d'Architecture (Visuel)

Diagramme visuel de l'architecture technique de Souk Digital.

8. Limites Actuelles et Améliorations Futures

Données locales : Les données initiales et les commandes sont stockées côté client (Zustand + localStorage) sans base de données distante.

Authentification : Le changement de rôle est simulé pour faciliter la démonstration ; une authentification réelle (ex. NextAuth / Supabase Auth) et une protection serveur des routes pourront être ajoutées par la suite.

Paiement & Webhooks : Intégration complète des webhooks Stripe et d'une base de données relationnelle (PostgreSQL / Prisma) pour un environnement de production.
