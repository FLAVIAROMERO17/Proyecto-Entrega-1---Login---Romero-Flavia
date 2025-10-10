
const Product = require('../models/Product');

class ProductDAO {
  async getAll() {
    return await Product.find();
  }

  async getById(id) {
    return await Product.findById(id);
  }

  async create(productData) {
    return await Product.create(productData);
  }

  async update(id, updateData) {
    return await Product.findByIdAndUpdate(id, updateData, { new: true });
  }

  async delete(id) {
    return await Product.findByIdAndDelete(id);
  }

  async paginate(filter, options) {
    return await Product.paginate(filter, options);
  }
}

module.exports = ProductDAO;
