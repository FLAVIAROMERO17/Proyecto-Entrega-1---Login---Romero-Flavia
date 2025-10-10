const crypto = require('crypto');
const bcrypt = require('bcrypt');

async function createResetToken() {
  const raw = crypto.randomBytes(32).toString('hex');
  return raw;
}

function hashToken(token) {
  // hash with sha256 (or bcrypt)
  return crypto.createHash('sha256').update(token).digest('hex');
}

module.exports = { createResetToken, hashToken };
