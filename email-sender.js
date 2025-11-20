// email-sender.js
require('dotenv').config(); // Charge les variables du fichier .env
// ... le reste de votre code

// Importe le package nodemailer
const nodemailer = require('nodemailer');

// 1. Configure le service d'envoi d'e-mail (transporter)
// REMPLACER LES INFORMATIONS DE CONNEXION AVEC VOS PROPRES DÉTAILS
const transporter = nodemailer.createTransport({
  service: 'gmail', // Utiliser 'gmail' pour Gmail, 'outlook' pour Outlook, etc.
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS,
  }
});

// 2. Définit les détails de l'e-mail
const mailOptions = {
  from: process.env.EMAIL_USER,  
  to: process.env.EMAIL_PASS, 
  subject: 'Test d\'envoi avec Node.js et Nodemailer', // Le sujet
  html: '<h1>Bonjour depuis Node.js !</h1><p>Ceci est un test d\'envoi d\'e-mail.</p>' // Le contenu en HTML
};

// 3. Envoie l'e-mail
transporter.sendMail(mailOptions, function(error, info){
  if (error) {
    console.log("Erreur lors de l'envoi de l'e-mail :");
    console.log(error);
  } else {
    console.log('E-mail envoyé : ' + info.response);
  }
});