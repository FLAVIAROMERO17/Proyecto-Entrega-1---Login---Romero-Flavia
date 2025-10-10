const User = require('../models/User');

class UserDAO {
  async create(userData) {
    return User.create(userData);
  }
  async findByEmail(email) {
    return User.findOne({ email: email.toLowerCase() });
  }
  async findById(id) {
    return User.findById(id);
  }
  async update(id, update) {
    return User.findByIdAndUpdate(id, update, { new: true });
  }
  async findByResetToken(tokenHash) {
    return User.findOne({ resetPasswordToken: tokenHash, resetPasswordExpires: { $gt: new Date() } });
  }
}

module.exports = new UserDAO();
