const bcrypt = require("bcrypt");
const User = require("../models/User");

exports.signup = (req, res) => {
  const user = new User({
    email: req.body.email,
    password: req.body.password,
  });
  //validation email et password rempli (renvoyer l'erreur correspondant)
  //vérifier si l'email existe (renvoyer l'erreur correspondant)
  bcrypt
    .hash(user.password, 10)
    .then((hash) => {
      user
        .then(() => res.status(201).json({ message: "Utilisateur créé" }))
        .catch((error) => res.status(400).json({ error }))
        .save();
    })
    .catch((error) => res.status(500).json({ error }));
};
