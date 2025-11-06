anaelle_1/
├─ admin.html          # inchangé
├─ index.html
├─ vente.html
├─ contact.html
├─ galerie.html
├─ css/
│  ├─ style.css
│  ├─ menu.css
│  ├─ contact.css
│  └─ vente.css
├─ js/
│  ├─ admin.js        # modifié pour Firebase
│  ├─ app.js          # modifié pour Firebase
│  ├─ index.js
│  ├─ galerie.js
│  └─ menu.js
├─ data/
│  └─ products.json   # peut rester pour fallback
└─ album_photo/
   └─ (images galerie)


   Fonionnement fire base
   +-----------------+        Ajouter produit         +-----------------+
|   admin.html    |  ------------------------->  |     Firebase    |
|  (mode admin)   |                                |   Cloud        |
| - Formulaire    |                                |                 |
|   produit       |                                |  - Firestore    |
| - Upload image  |                                |    (nom, desc,  |
|                 |                                |     prix, lien) |
+-----------------+                                |  - Storage      |
                                                   |    (images)     |
                                                   +-----------------+
                                                            |
                                                            | Lire les produits
                                                            v
                                                   +-----------------+
                                                   |  vente.html     |
                                                   |  (boutique)     |
                                                   | - Affiche les   |
                                                   |   produits      |
                                                   | - Panier local  |
                                                   +-----------------+

