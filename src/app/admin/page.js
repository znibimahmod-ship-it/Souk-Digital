"use client";
import { useStore } from "@/store/useStore";

export default function AdminPage() {
  const { artisans, products, orders, updateArtisanStatus } = useStore();
  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Back-Office Administrateur</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border">
          <p className="text-sm text-stone-500">Total Produits</p>
          <p className="text-2xl font-bold">{products.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border">
          <p className="text-sm text-stone-500">Commandes Test</p>
          <p className="text-2xl font-bold">{orders.length}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border">
          <p className="text-sm text-stone-500">Chiffre d&apos;affaires Test</p>
          <p className="text-2xl font-bold text-amber-900">{totalSales} MAD</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border">
        <h2 className="font-bold mb-4">Validation des Artisans</h2>
        <div className="space-y-3">
          {artisans.map((artisan) => (
            <div key={artisan.id} className="flex flex-wrap items-center justify-between p-3 border rounded-lg">
              <div>
                <p className="font-bold">{artisan.name} — {artisan.city}</p>
                <p className="text-xs text-stone-500">{artisan.specialty} • Statut : <strong>{artisan.status}</strong></p>
              </div>
              <div className="flex gap-2">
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
