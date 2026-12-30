# Lab 6 : API REST Node.js / Express avec MySQL

## Structure
```
product-api/
├── index.js        (point d'entrée)
├── sql/            (scripts de la base)
├── postman/        (collection de tests)
└── src/
    ├── config/  routes/  controllers/
    └── services/  repositories/  middlewares/
```

## Installation
1. Exécuter `sql/create_database.sql` puis `sql/seed_data.sql`.
2. Créer l'utilisateur MySQL du lab et un fichier `product-api/.env`
   (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, DB_PORT, PORT).
3. Dans `product-api` : `npm install` puis `npm start`.

## Routes
- `/api/products` et `/api/categories` : GET, POST
- `/api/products/:id` et `/api/categories/:id` : GET, PUT, DELETE
- `/api/products/search` : name, minPrice, maxPrice, categoryId, limit, offset, sort

## Quelques Corrections apportées
- Tri limité à certaines colonnes (protection contre l'injection SQL).
- Suppression de catégorie : liste des produits et comparaison des id corrigées.