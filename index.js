const http = require("node:http");
const router = require("find-my-way")();
const fs = require("node:fs/promises");
const path = require("path");

console.log(process.argv);

const PORT = process?.argv[2] || 80;
const root = path.join("D:/DEV");

router.on("GET", "/explorer/*", async (req, res, params) => {
  const r = path.join(root, params["*"] || "/");

  if (!r.startsWith(root)) {
    res.end("Dilarang Akses");
  }

  try {
    const daftar = await fs.readdir(r, {
      withFileTypes: true,
    });

    let ls = [];

    for (const item of daftar) {
      ls.push({
        name: item.name,
        isFile: item.isFile(),
        isDirectory: item.isDirectory(),
      });
    }

    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify(ls));
  } catch (error) {
    res.end(error.message);
  }
});

router.on("GET", "/", async (req, res, params) => {
  const f = await fs.readFile("./src/index.html");

  res.end(f);
});

router.on("POST", "/add", async (req, res) => {});

const server = http.createServer((req, res) => {
  if (req.method === "POST") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk.toString();
    });

    req.on("end", () => {
      console.log(body);
    });
  }

  router.lookup(req, res);
});

server.listen(PORT, () => {
  console.log("Server berjalan di http://localhost:", PORT);
});
