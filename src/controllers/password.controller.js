const userRepo = require('../repositories/UserRepository');
const { createResetToken, hashToken } = require('../utils/Tokens');
const MailService = require('../services/MailService');
const bcrypt = require('bcrypt');

const BCRYPT_SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10');

async function requestPasswordReset(req, res) {
  try {
    const { email } = req.body;
    const user = await userRepo.getByEmail(email);
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

    const rawToken = await createResetToken();
    const tokenHash = hashToken(rawToken);

    // set token and expiry (1 hour)
    user.resetPasswordToken = tokenHash;
    user.resetPasswordExpires = Date.now() + 3600000; // 1h
    await user.save();

    const resetLink = `${process.env.CLIENT_BASE_URL}/reset-password?token=${rawToken}&email=${encodeURIComponent(email)}`;
    await MailService.sendResetPassword(email, resetLink);

    res.json({ message: 'Correo de recuperación enviado' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function performPasswordReset(req, res) {
  try {
    const { token, email, newPassword } = req.body;
    if (!token || !email || !newPassword) return res.status(400).json({ error: 'Datos incompletos' });

    const tokenHash = hashToken(token);
    const user = await userRepo.findByResetToken(tokenHash);
    if (!user) return res.status(400).json({ error: 'Token inválido o expirado' });

    // avoid same password: compare newPassword hashed with stored hash
    const same = bcrypt.compareSync(newPassword, user.password);
    if (same) return res.status(400).json({ error: 'No puedes usar la misma contraseña que tenías' });

    // set new password (pre save hook or manual hash)
    const hashed = bcrypt.hashSync(newPassword, BCRYPT_SALT_ROUNDS);
    user.password = hashed;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.json({ message: 'Contraseña restablecida con éxito' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = { requestPasswordReset, performPasswordReset };
