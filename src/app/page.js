"use client";
import { useState } from "react";
import Link from "next/link";
import { Search, MapPin } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function HomePage() {
  const { products, artisans, addToCart } = useStore();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Tous");
  const [city, setCity] = useState("Toutes");
  const [maxPrice, setMaxPrice] = useState(5000);

  // Afficher uniquement les produits des artisans approuvés
  const approvedIds = artisans.filter((a) => a.status === "approved").map((a) => a.id);

  const filtered = products.filter((p) => {
    const isApproved = approvedIds.includes(p.artisanId);
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "Tous" || p.category === category;
    const matchCity = city === "Toutes" || p.city === city;
    const matchPrice = p.price <= maxPrice;
    return isApproved && matchSearch && matchCat && matchCity && matchPrice;
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-amber-950">Trésors de l&apos;Artisanat Marocain</h1>
        <p className="text-stone-600 mt-1">Découvrez des pièces authentiques fabriquées à la main par nos maâlems.</p>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-stone-200 mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 text-stone-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-3 py-2 border rounded-lg text-sm"
          />
        </div>

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
          <option value="Tous">Toutes les catégories</option>
          <option value="Zellige">Zellige</option>
          <option value="Tapis">Tapis</option>
          <option value="Poterie">Poterie</option>
          <option value="Maroquinerie">Maroquinerie</option>
        </select>

        <select value={city} onChange={(e) => setCity(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
          <option value="Toutes">Toutes les villes</option>
          <option value="Fès">Fès</option>
          <option value="Marrakech">Marrakech</option>
          <option value="Safi">Safi</option>
        </select>

        <div className="flex flex-col justify-center">
          <label className="text-xs text-stone-600 mb-1">Prix max : <strong>{maxPrice} MAD</strong></label>
          <input
            type="range"
            min="100"
            max="5000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </div>

      {/* Grille des produits */}
      {filtered.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-xl border">
          <p className="text-stone-500 mb-3">Aucun produit trouvé avec ces filtres.</p>
          <button
            onClick={() => { setSearch(""); setCategory("Tous"); setCity("Toutes"); setMaxPrice(5000); }}
            className="bg-amber-800 text-white px-4 py-2 rounded-lg text-sm"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden flex flex-col">
              <img src={product.image} alt={product.title} className="h-48 w-full object-cover" />
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center text-xs text-amber-800 font-semibold mb-1">
                    <span>{product.category}</span>
                    <span className="flex items-center gap-1"><MapPin size={12} /> {product.city}</span>
                  </div>
                  <Link href={`/product/${product.id}`} className="text-lg font-bold hover:text-amber-800">
                    {product.title}
                  </Link>
                  <p className="text-xs text-stone-500 mt-1">Par {product.artisanName}</p>
                </div>

                <div className="mt-4 pt-3 border-t flex items-center justify-between">
                  <span className="text-lg font-bold text-amber-900">{product.price} MAD</span>
                  <button
                    disabled={product.stock === 0}
                    onClick={() => addToCart(product)}
                    className="bg-amber-800 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-amber-700 disabled:bg-stone-300"
                  >
                    {product.stock === 0 ? "Rupture" : "+ Panier"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
