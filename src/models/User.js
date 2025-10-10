
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;

const userSchema = new mongoose.Schema({
  first_name: { type: String, required: true },
  last_name:  { type: String, required: true },
  email:      { type: String, required: true, unique: true, lowercase: true, index: true },
  age:        { type: Number, default: 0 },
  password:   { type: String, required: true },
  cart:       { type: mongoose.Schema.Types.ObjectId, ref: 'Cart' },
  role:       { type: String, default: 'user', enum: ['user','admin'] },
  resetPasswordToken: { type: String }, // hashed token
  resetPasswordExpires: { type: Date }
}, { timestamps: true });

// Antes de guardar, hasheamos la password si cambió
userSchema.pre('save', function(next) {
  const user = this;
  if (!user.isModified('password')) return next();

  const saltRounds = SALT_ROUNDS;
  const hash = bcrypt.hashSync(user.password, saltRounds);
  user.password = hash;
  next();
});

// Método para comparar passwords
userSchema.methods.isValidPassword = function(password) {
  return bcrypt.compareSync(password, this.password);
};

module.exports = mongoose.model('User', userSchema);
