"use client";
import { useState } from "react";
import { useStore } from "@/store/useStore";

export default function ArtisanPage() {
  const { products, orders, addProduct } = useStore();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Zellige");
  const [city, setCity] = useState("Fès");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("5");

  const handleSubmit = (e) => {
    e.preventDefault();
    addProduct({
      title,
      category,
      city,
      price: Number(price),
      stock: Number(stock),
      image: "https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=600&q=80",
      description: "Création artisanale ajoutée depuis l'espace artisan.",
    });
    setTitle("");
    setPrice("");
    alert("Produit ajouté au catalogue !");
  };

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Espace Artisan — Maâlem Hassan</h1>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border grid grid-cols-1 md:grid-cols-6 gap-4">
        <input required placeholder="Nom du produit" value={title} onChange={(e) => setTitle(e.target.value)} className="border rounded-lg px-3 py-2 text-sm md:col-span-2" />
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
          <option value="Zellige">Zellige</option>
          <option value="Tapis">Tapis</option>
          <option value="Poterie">Poterie</option>
          <option value="Maroquinerie">Maroquinerie</option>
        </select>
        <input required placeholder="Ville" value={city} onChange={(e) => setCity(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
        <input required type="number" placeholder="Prix (MAD)" value={price} onChange={(e) => setPrice(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
        <input required type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
        <button type="submit" className="bg-amber-800 text-white rounded-lg px-4 py-2 text-sm font-medium hover:bg-amber-700 md:col-span-6">
          + Ajouter Produit
        </button>
      </form>

      <div className="bg-white p-6 rounded-xl border">
        <h2 className="font-bold mb-4">Mes Produits ({products.length}) & Commandes ({orders.length})</h2>
        <div className="space-y-2 text-sm">
          {products.map((p) => (
            <div key={p.id} className="flex justify-between py-2 border-b">
              <span>{p.title} ({p.city})</span>
              <span><strong>{p.price} MAD</strong> — Stock : {p.stock}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
