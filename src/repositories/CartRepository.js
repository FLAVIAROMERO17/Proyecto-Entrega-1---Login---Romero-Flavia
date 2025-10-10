
const CartDAO = require('../dao/CartDAO');
const CartDTO = require('../dto/CartDTO');

class CartRepository {
  constructor() {
    this.dao = new CartDAO();
  }

  async create(cartData) {
    const cart = await this.dao.create(cartData);
    return new CartDTO(cart.toObject());
  }

  async getById(id) {
    const cart = await this.dao.getById(id);
    if (!cart) return null;
    return new CartDTO(cart.toObject());
  }

  async addProduct(cartId, productId, quantity = 1) {
    const updatedCart = await this.dao.addProduct(cartId, productId, quantity);
    return updatedCart ? new CartDTO(updatedCart.toObject()) : null;
  }

  async update(cartId, data) {
    const updated = await this.dao.update(cartId, data);
    return updated ? new CartDTO(updated.toObject()) : null;
  }

  async deleteProduct(cartId, productId) {
    const updatedCart = await this.dao.deleteProduct(cartId, productId);
    return updatedCart ? new CartDTO(updatedCart.toObject()) : null;
  }

  async clearCart(cartId) {
    const cleared = await this.dao.clearCart(cartId);
    return cleared ? new CartDTO(cleared.toObject()) : null;
  }
}

module.exports = CartRepository;
