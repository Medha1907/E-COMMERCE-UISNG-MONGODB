# Express E-Commerce (Local JSON Storage)

Simple Express.js backend for managing products, users, and orders using only Express and local JSON files for storage.

## Install

```
npm install
npm start
```

## API Endpoints

- Products: GET `/products`, GET `/products/:id`, POST `/products`, PUT `/products/:id`, DELETE `/products/:id`
- Users: GET `/users`, GET `/users/:id`, POST `/users`, PUT `/users/:id`, DELETE `/users/:id`
- Orders: GET `/orders`, GET `/orders/:id`, GET `/orders/:id/total`, POST `/orders`, PUT `/orders/:id`, DELETE `/orders/:id`

## Storage

Data is stored in the `data/` folder as JSON files: `products.json`, `users.json`, `orders.json`.

## Notes

- No database used — local JSON files only.
- Keep backups of `data/` if used for persistent data.
