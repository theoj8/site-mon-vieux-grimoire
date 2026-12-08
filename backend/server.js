require("dotenv").config();
const mongoose= require("mongoose");
const app = require("./app.js");
const PORT = 4000; 

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("Connexion réussi");
      app.listen(PORT, () => {
        console.log(`Serveur lancé sur http://localhost:${PORT}`);
      });
  })
  .catch((error) => {
    console.error("Connexion échouée", error);
  });