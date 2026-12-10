"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function CartPage() {
  const { cart, updateQuantity, placeOrder } = useStore();
  const router = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState("Casablanca");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // Paiement Test Local (rapide et sans clé API)
  const handleSimulatedPay = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const order = placeOrder({ name, city }, "Carte Test (Simulée)");
      setLoading(false);
      if (order) router.push(`/success?orderId=${order.id}`);
    }, 1000);
  };

  // Paiement Test via Stripe Checkout (si STRIPE_SECRET_KEY est configuré)
  const handleStripePay = async () => {
    setLoading(true);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart }),
    });
    const data = await res.json();
    setLoading(false);
    if (data.url) window.location.href = data.url;
    else alert(data.error || "Ajoutez STRIPE_SECRET_KEY dans .env.local pour Stripe réel.");
  };

  if (cart.length === 0) {
    return <div className="text-center py-12 bg-white rounded-xl border">Votre panier est vide.</div>;
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-2xl font-bold">Votre Panier</h1>
        {cart.map((item) => (
          <div key={item.id} className="bg-white p-4 rounded-xl border flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img src={item.image} alt={item.title} className="w-16 h-16 object-cover rounded-lg" />
              <div>
                <h3 className="font-bold">{item.title}</h3>
                <p className="text-sm text-stone-500">{item.price} MAD</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-2.5 py-1 border rounded">-</button>
              <span className="px-2 font-semibold">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-2.5 py-1 border rounded">+</button>
              <button onClick={() => updateQuantity(item.id, 0)} className="text-red-600 ml-2"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSimulatedPay} className="bg-white p-6 rounded-xl border h-fit space-y-4">
        <h2 className="text-xl font-bold">Validation & Paiement Test</h2>
        <div className="flex justify-between font-bold text-lg border-b pb-3">
          <span>Total :</span>
          <span className="text-amber-900">{total} MAD</span>
        </div>

        <input
          required
          type="text"
          placeholder="Votre nom complet"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />
        <input
          required
          type="text"
          placeholder="Ville de livraison"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-amber-800 text-white py-2.5 rounded-lg font-medium hover:bg-amber-700"
        >
          {loading ? "Traitement..." : "Payer (Mode Test Rapide)"}
        </button>

        <button
          type="button"
          onClick={handleStripePay}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2.5 rounded-lg font-medium hover:bg-indigo-500 text-sm"
        >
          Payer avec Stripe Checkout (Test)
        </button>
      </form>
    </div>
  );
}
