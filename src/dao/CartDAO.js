
const Cart = require('../models/Cart');

class CartDAO {
  async create(cartData = { products: [] }) {
    return await Cart.create(cartData);
  }

  async getById(id) {
    return await Cart.findById(id).populate('products.product');
  }

  async addProduct(cartId, productId, quantity = 1) {
    const cart = await Cart.findById(cartId);
    if (!cart) return null;

    const existingProduct = cart.products.find(p => p.product.toString() === productId);

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      cart.products.push({ product: productId, quantity });
    }

    return await cart.save();
  }

  async update(cartId, data) {
    return await Cart.findByIdAndUpdate(cartId, data, { new: true });
  }

  async deleteProduct(cartId, productId) {
    const cart = await Cart.findById(cartId);
    if (!cart) return null;

    cart.products = cart.products.filter(p => p.product.toString() !== productId);
    return await cart.save();
  }

  async clearCart(cartId) {
    return await Cart.findByIdAndUpdate(cartId, { products: [] }, { new: true });
  }
}

module.exports = CartDAO;
