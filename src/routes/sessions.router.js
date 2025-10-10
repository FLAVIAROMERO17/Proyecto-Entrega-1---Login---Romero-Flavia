// src/routes/sessions.router.js
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { passport } = require('../config/passport');

const JWT_SECRET = process.env.JWT_SECRET || 'secret_default_value';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '1h';

const UserDTO = require('../dto/UserDTO');

// Register
router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password, role } = req.body;
    if (!first_name || !last_name || !email || !password) {
      return res.status(400).json({ error: 'Faltan campos requeridos' });
    }

    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Email ya registrado' });

    const user = new User({
      first_name,
      last_name,
      email: email.toLowerCase(),
      age,
      password, // será hasheada por pre('save')
      role
    });

    await user.save();

    // No devolver password
    const { password: _, ...userData } = user.toObject();
    res.status(201).json({ message: 'Usuario creado', user: userData });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al crear usuario' });
  }
});

// Login -> genera JWT
router.post('/login', (req, res, next) => {
  passport.authenticate('login', { session: false }, (err, user, info) => {
    if (err) return next(err);
    if (!user) return res.status(401).json({ error: info?.message || 'No autorizado' });

    // Payload minimal: subject user id, email, role
    const payload = {
      sub: user._id,
      email: user.email,
      role: user.role
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

    // Opcional: devolver user sin password
    const { password, ...safeUser } = user.toObject();

    res.json({
      message: 'Login exitoso',
      token: token,
      user: safeUser
    });
  })(req, res, next);
});

// Current -> valida JWT y devuelve info
router.get('/current', passport.authenticate('jwt', { session: false }), (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Token inválido' });
  const dto = new UserDTO(req.user);
  res.json({ user: dto });
});

module.exports = router;
