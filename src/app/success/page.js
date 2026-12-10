"use client";
import { useEffect } from "react";
import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function SuccessPage() {
  const { clearCart } = useStore();
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="max-w-md mx-auto text-center bg-white p-8 rounded-xl border space-y-4">
      <CheckCircle className="mx-auto text-emerald-600" size={48} />
      <h1 className="text-2xl font-bold">Paiement Test Confirmé !</h1>
      <p className="text-sm text-stone-600">
        Merci pour votre commande sur Souk Digital. Votre panier a été mis à jour.
      </p>
      <Link href="/" className="inline-block bg-amber-800 text-white px-5 py-2 rounded-lg text-sm">
        Retour au catalogue
      </Link>
    </div>
  );
}
