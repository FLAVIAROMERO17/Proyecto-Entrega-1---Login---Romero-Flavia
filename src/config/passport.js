// src/config/passport.js
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const { Strategy: JWTStrategy, ExtractJwt } = require('passport-jwt');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'secret_default_value';

// Local strategy: login con email + password
const initLocalStrategy = () => {
  passport.use('login', new LocalStrategy(
    { usernameField: 'email', passwordField: 'password', session: false },
    async (email, password, done) => {
      try {
        const user = await User.findOne({ email: email.toLowerCase() });
        if (!user) return done(null, false, { message: 'Usuario no encontrado' });

        const isValid = user.isValidPassword(password);
        if (!isValid) return done(null, false, { message: 'Contraseña inválida' });

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  ));
};

// JWT strategy
const initJwtStrategy = () => {
  passport.use('jwt', new JWTStrategy({
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: JWT_SECRET,
    passReqToCallback: false
  }, async (jwtPayload, done) => {
    try {
      // jwtPayload should include user id / email
      const user = await User.findById(jwtPayload.sub).select('-password');
      if (user) return done(null, user);
      return done(null, false, { message: 'Token inválido' });
    } catch (err) {
      return done(err, false);
    }
  }));
};

module.exports = {
  initPassport: () => {
    initLocalStrategy();
    initJwtStrategy();
  },
  passport
};
