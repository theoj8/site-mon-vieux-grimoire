const app = require("./app.js");
const PORT = 4000;

app.listen(PORT, () => {
  console.log("Serveur lancé sur `http://localhost:${PORT}\`");
});
