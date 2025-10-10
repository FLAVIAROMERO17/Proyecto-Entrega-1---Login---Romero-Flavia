const userDAO = require('../dao/UserDAO');

class UserRepository {
  async createUser(data) {
    // aquí podrías mapear DTOs -> modelos si fuera necesario
    return userDAO.create(data);
  }
  async getByEmail(email) {
    return userDAO.findByEmail(email);
  }
  async getById(id) {
    return userDAO.findById(id);
  }
  async updateUser(id, update) {
    return userDAO.update(id, update);
  }
  async findByResetToken(tokenHash) {
    return userDAO.findByResetToken(tokenHash);
  }
}

module.exports = new UserRepository();
