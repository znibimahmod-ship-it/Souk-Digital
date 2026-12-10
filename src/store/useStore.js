"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { initialProducts, initialArtisans } from "@/data/mockData";

export const useStore = create(
  persist(
    (set, get) => ({
      role: "client", // "client" | "artisan" | "admin"
      setRole: (role) => set({ role }),

      products: initialProducts,
      artisans: initialArtisans,
      cart: [],
      orders: [],

      // Panier
      addToCart: (product) => {
        const cart = get().cart;
        const existing = cart.find((item) => item.id === product.id);
        if (existing) {
          if (existing.quantity >= product.stock) return;
          set({
            cart: cart.map((item) =>
              item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
            ),
          });
        } else {
          if (product.stock <= 0) return;
          set({ cart: [...cart, { ...product, quantity: 1 }] });
        }
      },
      updateQuantity: (id, qty) => {
        if (qty <= 0) {
          set({ cart: get().cart.filter((item) => item.id !== id) });
        } else {
          set({
            cart: get().cart.map((item) => {
              if (item.id !== id) return item;
              const maxQty = item.stock ?? qty;
              return { ...item, quantity: Math.min(qty, maxQty) };
            }),
          });
        }
      },
      clearCart: () => set({ cart: [] }),

      // Commande (Paiement Test)
      placeOrder: (customerInfo, paymentMethod) => {
        const { cart, products, orders } = get();
        if (cart.length === 0) return null;

        const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const newOrder = {
          id: `CMD-${Date.now().toString().slice(-5)}`,
          items: cart,
          total,
          customer: customerInfo,
          paymentMethod,
          date: new Date().toLocaleDateString("fr-MA"),
        };

        const updatedProducts = products.map((p) => {
          const bought = cart.find((c) => c.id === p.id);
          return bought ? { ...p, stock: Math.max(0, p.stock - bought.quantity) } : p;
        });

        set({
          orders: [newOrder, ...orders],
          products: updatedProducts,
          cart: [],
        });
        return newOrder;
      },

      // Artisan : ajouter produit
      addProduct: (newProd) =>
        set({
          products: [
            {
              ...newProd,
              id: `prod-${Date.now()}`,
              artisanId: "art-1",
              artisanName: "Maâlem Hassan",
            },
            ...get().products,
          ],
        }),

      // Admin : valider / rejeter artisan
      updateArtisanStatus: (id, status) =>
        set({
          artisans: get().artisans.map((a) => (a.id === id ? { ...a, status } : a)),
        }),
    }),
    { name: "souk-digital-storage" }
  )
);
