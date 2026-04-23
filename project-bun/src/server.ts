const server = Bun.serve({
  port: 3000,
  fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    console.log(`[${new Date().toLocaleTimeString()}] ${method} ${path}`);

    // GET /
    if (path === "/" && method === "GET") {
      return new Response("<h1>Halaman Utama (Bun)</h1>", {
        headers: { "Content-Type": "text/html" },
      });
    }
    // GET /about
    else if (path === "/about" && method === "GET") {
      return new Response("<h1>Tentang Kami (Bun)</h1>", {
        headers: { "Content-Type": "text/html" },
      });
    }
    // GET /api/users
    else if (path === "/api/users" && method === "GET") {
      return new Response(JSON.stringify([
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ]), { headers: { "Content-Type": "application/json" } });
    }
    // POST /api/users
    else if (path === "/api/users" && method === "POST") {
      return request.json().then((data) => {
        return new Response(JSON.stringify({ message: "User berhasil ditambahkan", data }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      });
    }
    // GET /products
    else if (path === "/products" && method === "GET") {
      return new Response(JSON.stringify([
        { id: 1, name: "Laptop" },
        { id: 2, name: "Mouse" },
      ]), { headers: { "Content-Type": "application/json" } });
    }
    // GET /products/:id
    else if (path.startsWith("/products/") && method === "GET") {
      const id = path.split("/")[2];
      return new Response(JSON.stringify({ id: Number(id), name: `Produk ${id}` }), {
        headers: { "Content-Type": "application/json" },
      });
    }
    // 404
    else {
      return new Response("<h1>404 - Halaman Tidak Ditemukan</h1>", {
        status: 404,
        headers: { "Content-Type": "text/html" },
      });
    }
  },
});

console.log(`🚀 Server Bun berjalan di http://localhost:${server.port}`);