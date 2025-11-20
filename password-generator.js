// Importe le package generate-password
const generator = require('generate-password');

// Fonction pour générer et afficher le mot de passe
function generateAndLogPassword() {
  // Configuration pour un mot de passe aléatoire
  const password = generator.generate({
    length: 10,           // Longueur du mot de passe (10 caractères)
    numbers: true,        // Inclure des chiffres
    symbols: true,        // Inclure des symboles
    uppercase: true,      // Inclure des majuscules
    excludeSimilarCharacters: true // Exclure les caractères ambigus (o, O, l, 1, etc.)
  });

  console.log("Mot de passe aléatoire généré :");
  console.log(password);
}

// Exécute la fonction
generateAndLogPassword();