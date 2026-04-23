# PWL Routing

Implementasi routing manual menggunakan Node.js dan Bun.js dengan TypeScript. Mencakup route GET/POST untuk users dan products.

## Struktur Project

```
pwl-routing/
├── project-node/
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       └── server.ts
└── project-bun/
    ├── package.json
    ├── tsconfig.json
    └── src/
        └── server.ts
```

## Teknologi

- Node.js + TypeScript (project-node)
- Bun.js + TypeScript (project-bun)

## Cara Menjalankan

### Project Node.js

```bash
cd project-node
npm install
npm start
```

### Project Bun.js

```bash
cd project-bun
bun run src/server.ts
```

## Daftar Route

| Route | Method | Deskripsi |
|-------|--------|-----------|
| `/` | GET | Halaman utama |
| `/about` | GET | Halaman tentang |
| `/api/users` | GET | Ambil semua user |
| `/api/users` | POST | Tambah user baru |
| `/products` | GET | Ambil semua produk |
| `/products/:id` | GET | Ambil produk by ID |

## Cara Test POST (PS)

```powershell
Invoke-RestMethod -Method POST -Uri http://localhost:3000/api/users -ContentType "application/json" -Body '{"name": "Charlie"}'
```
- Fahdil Raihandi - H1101241035