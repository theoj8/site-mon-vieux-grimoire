const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.signup = (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'Email ou mot de passe manquant.' });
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

exports.login = (req, res) => {
  if (!req.body.email || !req.body.password) {
    return res.status(400).json({ message: 'Email ou mot de passe manquant.' });
  }
  User.findOne({ email: req.body.email })
    .then((user) => {
      if (!user) {
        return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
      }
      bcrypt.compare(req.body.password, user.password)
        .then((valid) => {
          if (!valid) {
            return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
          }
          res.status(200).json({
            userId: user._id,
            token: jwt.sign(
              { userId: user._id },
              process.env.JWT_SECRET,
              { expiresIn: '24h' },
            ),
          });
        })
        .catch((error) => res.status(500).json({ error }));
    })
    .catch((error) => res.status(500).json({ error }));
};
