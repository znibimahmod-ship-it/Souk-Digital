import os
import zipfile
from PIL import Image, ImageDraw, ImageFont

os.makedirs("captures", exist_ok=True)

def load_font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for path in candidates:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()

font_title = load_font(22, bold=True)
font_h2 = load_font(18, bold=True)
font_body = load_font(14, bold=False)
font_bold = load_font(14, bold=True)
font_small = load_font(12, bold=False)

W, H = 1200, 720

def draw_navbar(draw, role_label="Visiteur / Client", cart_count=0):
    draw.rectangle([0, 0, W, 56], fill=(120, 53, 15))
    draw.text((24, 17), "Souk Digital", fill=(255, 255, 255), font=font_h2)
    draw.text((200, 20), "Catalogue", fill=(254, 243, 199), font=font_body)
    draw.rectangle([W - 310, 12, W - 195, 44], fill=(180, 83, 9), outline=None)
    draw.text((W - 295, 20), f"Panier ({cart_count})", fill=(255, 255, 255), font=font_body)
    draw.rectangle([W - 180, 12, W - 24, 44], fill=(69, 26, 3))
    draw.text((W - 168, 20), f"Role: {role_label}", fill=(252, 211, 77), font=font_small)

def draw_card(draw, x, y, w, h, title, cat, city, price, stock, accent=(146, 64, 14)):
    draw.rectangle([x, y, x + w, y + h], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
    draw.rectangle([x + 2, y + 2, x + w - 2, y + 145], fill=(231, 229, 228))
    draw.text((x + 16, y + 68), f"[{cat} - {city}]", fill=(87, 83, 78), font=font_bold)
    draw.text((x + 14, y + 158), f"{cat}  •  {city}", fill=accent, font=font_small)
    draw.text((x + 14, y + 180), title, fill=(28, 25, 23), font=font_bold)
    draw.text((x + 14, y + 205), f"Stock: {stock} unites", fill=(120, 113, 108), font=font_small)
    draw.line([x + 14, y + 232, x + w - 14, y + 232], fill=(231, 229, 228), width=1)
    draw.text((x + 14, y + 244), f"{price} MAD", fill=(120, 53, 15), font=font_h2)
    draw.rectangle([x + w - 108, y + 240, x + w - 14, y + 272], fill=(146, 64, 14))
    draw.text((x + w - 96, y + 248), "+ Panier", fill=(255, 255, 255), font=font_small)

# 1. Architecture
img_arch = Image.new("RGB", (W, H), (250, 250, 249))
d = ImageDraw.Draw(img_arch)
d.rectangle([0, 0, W, 64], fill=(28, 25, 23))
d.text((28, 20), "Architecture Technique — Souk Digital (Next.js App Router + Zustand + Stripe Test)", fill=(255, 255, 255), font=font_h2)

boxes = [
    (40, 120, 320, 210, "Client / Navigateur", ["Next.js App Router (UI)", "Filtres & Recherche", "Switch Role (Client/Artisan/Admin)"]),
    (440, 120, 320, 210, "Etat Global (Zustand)", ["useStore.js + persist", "Cart, Products, Artisans, Orders", "Synchronisation localStorage"]),
    (840, 120, 320, 210, "Route Handler Next.js", ["src/app/api/checkout/route.js", "Creation Stripe Checkout Session", "Retour vers /success ou /cart"]),
    (240, 420, 320, 180, "Espaces Metier", ["/ (Catalogue) & /product/[id]", "/artisan (Ajout produit & stock)", "/admin (Validation artisans & stats)"]),
    (640, 420, 320, 180, "Paiement Test (2 Modes)", ["Mode Test Rapide (local/simule)", "Stripe Mode Test (carte 4242...)", "Mise a jour stock & panier"]),
]
for bx, by, bw, bh, btitle, lines in boxes:
    d.rectangle([bx, by, bx + bw, by + bh], fill=(255, 255, 255), outline=(146, 64, 14), width=2)
    d.rectangle([bx, by, bx + bw, by + 38], fill=(146, 64, 14))
    d.text((bx + 14, by + 10), btitle, fill=(255, 255, 255), font=font_bold)
    for idx, line in enumerate(lines):
        d.text((bx + 14, by + 54 + idx * 28), f"• {line}", fill=(41, 37, 36), font=font_body)

d.line([360, 225, 440, 225], fill=(120, 53, 15), width=3)
d.line([760, 225, 840, 225], fill=(120, 53, 15), width=3)
d.line([200, 330, 400, 420], fill=(120, 53, 15), width=3)
d.line([600, 330, 800, 420], fill=(120, 53, 15), width=3)
img_arch.save("captures/01-architecture.png")

# 2. Catalogue
img_cat = Image.new("RGB", (W, H), (250, 250, 249))
d = ImageDraw.Draw(img_cat)
draw_navbar(d, "Visiteur / Client", 1)
d.text((40, 80), "Tresors de l'Artisanat Marocain", fill=(69, 26, 3), font=font_title)
d.rectangle([40, 122, 1160, 184], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
d.rectangle([56, 136, 310, 170], fill=(245, 245, 244), outline=(168, 162, 158))
d.text((66, 145), "Recherche: Zellige / Tapis...", fill=(87, 83, 78), font=font_small)
d.rectangle([326, 136, 560, 170], fill=(245, 245, 244), outline=(168, 162, 158))
d.text((336, 145), "Categorie: Tous", fill=(28, 25, 23), font=font_small)
d.rectangle([576, 136, 810, 170], fill=(245, 245, 244), outline=(168, 162, 158))
d.text((586, 145), "Ville: Toutes", fill=(28, 25, 23), font=font_small)
d.text((830, 145), "Prix max: 5000 MAD", fill=(28, 25, 23), font=font_bold)

draw_card(d, 40, 210, 355, 288, "Table Zellige de Fes", "Zellige", "Fes", 1200, 4)
draw_card(d, 422, 210, 355, 288, "Tapis Beni Ouarain", "Tapis", "Marrakech", 1850, 3)
draw_card(d, 805, 210, 355, 288, "Pouf en Cuir Veritable", "Maroquinerie", "Fes", 450, 7)
img_cat.save("captures/02-catalogue-filtres.png")

# 3. Product Detail
img_prod = Image.new("RGB", (W, H), (250, 250, 249))
d = ImageDraw.Draw(img_prod)
draw_navbar(d, "Visiteur / Client", 1)
d.rectangle([40, 90, 1160, 620], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
d.rectangle([70, 120, 560, 580], fill=(231, 229, 228))
d.text((220, 340), "[Photo Produit: Table Zellige]", fill=(87, 83, 78), font=font_h2)
d.rectangle([600, 120, 820, 152], fill=(254, 243, 199))
d.text((612, 128), "Zellige  •  Fes", fill=(120, 53, 15), font=font_bold)
d.text((600, 175), "Table Zellige de Fes", fill=(28, 25, 23), font=font_title)
d.text((600, 215), "Artisan : Maalem Hassan", fill=(120, 113, 108), font=font_body)
d.text((600, 260), "Table artisanale en zellige traditionnel", fill=(41, 37, 36), font=font_body)
d.text((600, 285), "taille a la main a Fes.", fill=(41, 37, 36), font=font_body)
d.text((600, 340), "Stock disponible : 4 unites", fill=(28, 25, 23), font=font_bold)
d.text((600, 420), "1200 MAD", fill=(120, 53, 15), font=font_title)
d.rectangle([760, 412, 990, 458], fill=(146, 64, 14))
d.text((782, 428), "Ajouter et commander", fill=(255, 255, 255), font=font_bold)
img_prod.save("captures/03-produit-detail.png")

# 4. Cart & Test Payment
img_cart = Image.new("RGB", (W, H), (250, 250, 249))
d = ImageDraw.Draw(img_cart)
draw_navbar(d, "Visiteur / Client", 2)
d.text((40, 82), "Votre Panier", fill=(28, 25, 23), font=font_title)
d.rectangle([40, 130, 740, 230], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
d.text((60, 155), "Table Zellige de Fes", fill=(28, 25, 23), font=font_bold)
d.text((60, 182), "1200 MAD", fill=(120, 113, 108), font=font_body)
d.text((540, 168), "[-]   1   [+]   [Suppr]", fill=(28, 25, 23), font=font_bold)

d.rectangle([770, 130, 1160, 540], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
d.text((795, 152), "Validation & Paiement Test", fill=(28, 25, 23), font=font_h2)
d.text((795, 198), "Total : 1200 MAD", fill=(120, 53, 15), font=font_bold)
d.rectangle([795, 240, 1135, 280], fill=(250, 250, 249), outline=(168, 162, 158))
d.text((805, 252), "Nom: Youssef El Amrani", fill=(41, 37, 36), font=font_small)
d.rectangle([795, 296, 1135, 336], fill=(250, 250, 249), outline=(168, 162, 158))
d.text((805, 308), "Ville: Casablanca", fill=(41, 37, 36), font=font_small)
d.rectangle([795, 360, 1135, 405], fill=(146, 64, 14))
d.text((835, 375), "Payer (Mode Test Rapide)", fill=(255, 255, 255), font=font_bold)
d.rectangle([795, 420, 1135, 465], fill=(79, 70, 229))
d.text((820, 435), "Payer avec Stripe Checkout (Test)", fill=(255, 255, 255), font=font_bold)
img_cart.save("captures/04-panier-paiement-test.png")

# 5. Artisan Space
img_art = Image.new("RGB", (W, H), (250, 250, 249))
d = ImageDraw.Draw(img_art)
draw_navbar(d, "Artisan", 0)
d.text((40, 82), "Espace Artisan — Maalem Hassan", fill=(28, 25, 23), font=font_title)
d.rectangle([40, 130, 1160, 270], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
d.text((60, 150), "Ajouter un nouveau produit artisanal", fill=(28, 25, 23), font=font_bold)
d.rectangle([60, 182, 420, 218], fill=(250, 250, 249), outline=(168, 162, 158))
d.text((70, 193), "Nom: Plateau Martele Fes", fill=(41, 37, 36), font=font_small)
d.rectangle([440, 182, 640, 218], fill=(250, 250, 249), outline=(168, 162, 158))
d.text((450, 193), "Prix: 650 MAD", fill=(41, 37, 36), font=font_small)
d.rectangle([660, 182, 840, 218], fill=(250, 250, 249), outline=(168, 162, 158))
d.text((670, 193), "Stock: 6", fill=(41, 37, 36), font=font_small)
d.rectangle([860, 182, 1140, 218], fill=(146, 64, 14))
d.text((925, 193), "+ Ajouter Produit", fill=(255, 255, 255), font=font_bold)

d.rectangle([40, 300, 1160, 600], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
d.text((60, 322), "Mes Produits & Commandes Recues", fill=(28, 25, 23), font=font_bold)
rows = [
    "Table Zellige de Fes (Fes) — 1200 MAD — Stock: 4",
    "Pouf en Cuir Veritable (Fes) — 450 MAD — Stock: 7",
    "Plateau Martele Fes (Fes) — 650 MAD — Stock: 6",
]
for idx, r in enumerate(rows):
    d.text((60, 368 + idx * 42), r, fill=(41, 37, 36), font=font_body)
    d.line([60, 400 + idx * 42, 1140, 400 + idx * 42], fill=(231, 229, 228), width=1)
img_art.save("captures/05-espace-artisan.png")

# 6. Admin Back-Office
img_adm = Image.new("RGB", (W, H), (250, 250, 249))
d = ImageDraw.Draw(img_adm)
draw_navbar(d, "Administrateur", 0)
d.text((40, 82), "Back-Office Administrateur", fill=(28, 25, 23), font=font_title)

stats = [
    (40, 130, "Total Produits", "4"),
    (422, 130, "Commandes Test", "1"),
    (805, 130, "Chiffre d'affaires Test", "1200 MAD"),
]
for sx, sy, slabel, sval in stats:
    d.rectangle([sx, sy, sx + 355, sy + 110], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
    d.text((sx + 20, sy + 20), slabel, fill=(120, 113, 108), font=font_body)
    d.text((sx + 20, sy + 52), sval, fill=(120, 53, 15), font=font_title)

d.rectangle([40, 270, 1160, 610], fill=(255, 255, 255), outline=(214, 211, 209), width=2)
d.text((60, 292), "Validation des Artisans", fill=(28, 25, 23), font=font_bold)

artisans_list = [
    ("Maalem Hassan — Fes", "Zellige & Ceramique  •  Statut: approved", True),
    ("Cooperative Tiznit — Marrakech", "Tapis Amazigh  •  Statut: approved", True),
    ("Atelier Safi — Safi", "Poterie  •  Statut: pending", False),
]
for idx, (aname, asub, is_app) in enumerate(artisans_list):
    ay = 335 + idx * 84
    d.rectangle([60, ay, 1140, ay + 68], fill=(250, 250, 249), outline=(214, 211, 209))
    d.text((78, ay + 12), aname, fill=(28, 25, 23), font=font_bold)
    d.text((78, ay + 38), asub, fill=(87, 83, 78), font=font_small)
    d.rectangle([920, ay + 18, 1015, ay + 48], fill=(5, 150, 105))
    d.text((942, ay + 26), "Valider", fill=(255, 255, 255), font=font_small)
    d.rectangle([1030, ay + 18, 1122, ay + 48], fill=(220, 38, 38))
    d.text((1052, ay + 26), "Rejeter", fill=(255, 255, 255), font=font_small)

img_adm.save("captures/06-admin-validation.png")

# Package captures into a ZIP file
zip_name = "souk-digital-captures.zip"
with zipfile.ZipFile(zip_name, "w", zipfile.ZIP_DEFLATED) as zf:
    for fname in sorted(os.listdir("captures")):
        zf.write(os.path.join("captures", fname), arcname=f"captures/{fname}")
