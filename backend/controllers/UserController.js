const bcrypt = require('bcrypt');
const User = require('../models/User');

exports.signup = (req, res) => {
  if (!req.body.email || !req.body.password) {
    res.status(400).json({ message: 'Email ou mot de passe manquant.' });
    return;
  }
  User.findOne({ email: req.body.email })
    .then((existingUser) => {
      if (existingUser) {
        res.status(409).json({ message: 'Email déjà utilisé.' });
        return;
      }
      bcrypt.hash(req.body.password, 10)
        .then((hash) => {
          const user = new User({ email: req.body.email, password: hash });
          user.save()
            .then(() => res.status(201).json({ message: 'Utilisateur créé' }))
            .catch((error) => res.status(400).json({ error }));
        })
        .catch((error) => res.status(500).json({ error }));
    })
    .catch((error) => res.status(500).json({ error }));
};
