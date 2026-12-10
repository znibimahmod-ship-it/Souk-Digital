"use client";
import Link from "next/link";
import { ShoppingBag, Store, ShieldCheck, User } from "lucide-react";
import { useStore } from "@/store/useStore";

export default function Navbar() {
  const { role, setRole, cart } = useStore();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="bg-amber-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <Link href="/" className="text-xl font-bold tracking-wide flex items-center gap-2">
          <span>🏺 Souk Digital</span>
        </Link>

        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="hover:text-amber-200">Catalogue</Link>
          {role === "artisan" && (
            <Link href="/artisan" className="hover:text-amber-200 flex items-center gap-1">
              <Store size={16} /> Espace Artisan
            </Link>
          )}
          {role === "admin" && (
            <Link href="/admin" className="hover:text-amber-200 flex items-center gap-1">
              <ShieldCheck size={16} /> Admin
            </Link>
          )}
          <Link href="/cart" className="relative flex items-center gap-1 bg-amber-700 px-3 py-1.5 rounded-lg hover:bg-amber-600">
            <ShoppingBag size={16} />
            <span>Panier ({cartCount})</span>
          </Link>
        </div>

        {/* Switcher de rôle pour démonstration */}
        <div className="flex items-center gap-2 bg-amber-950 px-3 py-1 rounded-lg text-xs">
          <User size={14} />
          <span>Rôle :</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="bg-transparent font-semibold text-amber-300 focus:outline-none cursor-pointer"
          >
            <option value="client" className="text-black">Visiteur / Client</option>
            <option value="artisan" className="text-black">Artisan</option>
            <option value="admin" className="text-black">Administrateur</option>
          </select>
        </div>
      </div>
    </nav>
  );
}
