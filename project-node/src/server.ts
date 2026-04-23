import * as http from "http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  const url = req.url || "/";
  const method = req.method || "GET";

  console.log(`[${new Date().toLocaleTimeString()}] ${method} ${url}`);

  // GET /
  if (url === "/" && method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Halaman Utama</h1>");
  }
  // GET /about
  else if (url === "/about" && method === "GET") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Tentang Kami</h1>");
  }
  // GET /api/users
  else if (url === "/api/users" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify([
        { id: 1, name: "Alice" },
        { id: 2, name: "Bob" },
      ]),
    );
  }
  // POST /api/users
  else if (url === "/api/users" && method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      res.writeHead(201, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "User berhasil ditambahkan", data }));
    });
  }
  // GET /products
  else if (url === "/products" && method === "GET") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify([
        { id: 1, name: "Laptop" },
        { id: 2, name: "Mouse" },
      ]),
    );
  }
  // GET /products/:id
  else if (url.startsWith("/products/") && method === "GET") {
    const id = url.split("/")[2];
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ id: Number(id), name: `Produk ${id}` }));
  }
  // 404
  else {
    res.writeHead(404, { "Content-Type": "text/html" });
    res.end("<h1>404 - Halaman Tidak Ditemukan</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
