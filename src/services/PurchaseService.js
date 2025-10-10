const Product = require('../models/Product');
const Cart = require('../models/Cart');
const Ticket = require('../models/Ticket');
const mongoose = require('mongoose');

async function purchaseCart(cartId, purchaserEmail) {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const cart = await Cart.findById(cartId).populate('products.product').session(session);
    if (!cart) throw new Error('Carrito no encontrado');

    const outOfStock = [];
    const purchased = [];
    let totalAmount = 0;

    for (const item of cart.products) {
      const product = item.product;
      const qty = item.quantity;

      if (product.stock >= qty) {
        // decrement stock
        product.stock -= qty;
        await product.save({ session });
        purchased.push({ product: product._id, quantity: qty, price: product.price });
        totalAmount += product.price * qty;
      } else {
        outOfStock.push({ product: product._id, available: product.stock, requested: qty });
      }
    }

    let ticket = null;
    if (purchased.length > 0) {
      // create ticket
      const code = `TCKT-${Date.now()}-${Math.floor(Math.random()*1000)}`;
      ticket = await Ticket.create([{ code, amount: totalAmount, purchaser: purchaserEmail }], { session });
      // remove purchased items from cart
      cart.products = cart.products.filter(p => outOfStock.find(o => o.product.toString() === p.product.toString()));
      await cart.save({ session });
    }

    await session.commitTransaction();
    session.endSession();

    return { ticket: ticket ? ticket[0] : null, outOfStock, updatedCart: cart };
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    throw err;
  }
}

module.exports = { purchaseCart };
