"use client";
import { useParams, useRouter } from "next/navigation";
import { useStore } from "@/store/useStore";

export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { products, addToCart } = useStore();
  const product = products.find((p) => p.id === id);

  if (!product) return <p className="text-center py-10">Produit introuvable.</p>;

  return (
    <div className="bg-white p-6 rounded-xl border grid grid-cols-1 md:grid-cols-2 gap-8">
      <img src={product.image} alt={product.title} className="w-full h-80 object-cover rounded-lg" />
      <div className="flex flex-col justify-between">
        <div>
          <span className="text-xs bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full font-semibold">
            {product.category} • {product.city}
          </span>
          <h1 className="text-3xl font-bold mt-3">{product.title}</h1>
          <p className="text-sm text-stone-500 mt-1">Artisan : {product.artisanName}</p>
          <p className="text-stone-700 mt-4 leading-relaxed">{product.description}</p>
          <p className="mt-4 text-sm">
            Stock disponible : <strong>{product.stock} unités</strong>
          </p>
        </div>

        <div className="mt-6 flex items-center gap-4">
          <span className="text-2xl font-bold text-amber-900">{product.price} MAD</span>
          <button
            disabled={product.stock === 0}
            onClick={() => { addToCart(product); router.push("/cart"); }}
            className="bg-amber-800 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-amber-700 disabled:bg-stone-300"
          >
            Ajouter et commander
          </button>
        </div>
      </div>
    </div>
  );
}
