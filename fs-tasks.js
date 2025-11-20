// Importe le module File System
const fs = require('fs');

// 1. Créer un fichier nommé "welcome.txt" contenant "Hello Node"
// Le 'utf8' est l'encodage du fichier
fs.writeFile('welcome.txt', 'Hello Node', 'utf8', (err) => {
  if (err) {
    console.error("Erreur lors de la création du fichier 'welcome.txt':", err);
    return;
  }
  console.log("Le fichier 'welcome.txt' a été créé avec succès.");

  // 2. Lire le contenu du fichier et le console.log
  // Note : Il semble y avoir une coquille dans la consigne, nous allons lire 'welcome.txt'
  fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) {
      console.error("Erreur lors de la lecture du fichier 'welcome.txt':", err);
      return;
    }
    console.log("Contenu de welcome.txt :");
    console.log(data); // Affiche "Hello Node"
  });
});