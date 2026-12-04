# ShopSphere MongoDB collections

```text
User
 ├── addresses[] (embedded)
 ├── Cart (one per user) ── items[] ──> Product
 ├── Wishlist (one per user) ── products[] ──> Product
 ├── Order[] ── items[] (purchase snapshots)
 └── Review[] ──> Product

Category 1 ─────── * Product
Product 1 ──────── * Review
User 1 ─────────── * Order
```

Mongoose model definitions are in `server/src/models/index.js`. Passwords are stored as bcrypt hashes. The Order stores an address snapshot and product/price snapshots so historical order records remain readable even if the customer later edits their address or the product listing changes.
