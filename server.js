const http = require("http");

const port = process.env.PORT || 3000;

http.createServer((req, res) => {
  res.end("MiniCloud is working Lesss fuckinggg gooooo");
}).listen(port, () => {
  console.log("Server running on port", port);
});
