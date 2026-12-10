import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Souk Digital - Artisanat Marocain",
  description: "Marketplace de l'artisanat marocain",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-stone-50 text-stone-900 min-h-screen">
        <Navbar />
        <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      </body>
    </html>
  );
}
