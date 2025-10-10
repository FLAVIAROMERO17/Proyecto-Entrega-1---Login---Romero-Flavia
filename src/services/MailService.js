const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function sendResetPassword(email, resetLink) {
  const info = await transporter.sendMail({
    from: '"Ecommerce" <no-reply@ecommerce.local>',
    to: email,
    subject: 'Recuperación de contraseña',
    html: `
      <p>Has solicitado resetear tu contraseña. Haz click en el botón para continuar:</p>
      <a href="${resetLink}" style="display:inline-block;padding:10px 20px;background:#0b74de;color:#fff;text-decoration:none;border-radius:5px;">Restablecer contraseña</a>
      <p>Este enlace expirará en 1 hora.</p>
    `
  });
  return info;
}

module.exports = { sendResetPassword, transporter };
