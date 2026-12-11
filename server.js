const http = require("node:http");

const server = http.createServer((req, res) => {});

server.listen(3003, function () {
  console.log("oke");
});
