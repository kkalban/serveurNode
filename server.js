// Importe le module http
const http = require('http');
const port = 3000;

const server = http.createServer((req, res) => {
   // Définit l'en-tête de la réponse HTTP
  res.writeHead(200, {'Content-Type': 'text/html'});
  // Envoie la réponse au client
  res.end('<h1>Hello Node !!!!</h1>\n');
});

// Le serveur écoute sur le port spécifié
server.listen(port, () => {
  console.log(`Serveur en cours d'exécution sur http://localhost:${port}`);
});