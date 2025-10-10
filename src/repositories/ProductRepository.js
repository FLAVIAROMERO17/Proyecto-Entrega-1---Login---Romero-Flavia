
const ProductDAO = require('../dao/ProductDAO');
const ProductDTO = require('../dto/ProductDTO');

class ProductRepository {
  constructor() {
    this.dao = new ProductDAO();
  }

  async getAll() {
    const products = await this.dao.getAll();
    return products.map(p => new ProductDTO(p.toObject()));
  }

  async getById(id) {
    const product = await this.dao.getById(id);
    if (!product) return null;
    return new ProductDTO(product.toObject());
  }

  async create(data) {
    const created = await this.dao.create(data);
    return new ProductDTO(created.toObject());
  }

  async update(id, updateData) {
    const updated = await this.dao.update(id, updateData);
    return updated ? new ProductDTO(updated.toObject()) : null;
  }

  async delete(id) {
    return await this.dao.delete(id);
  }

  async paginate(filter, options) {
    const result = await this.dao.paginate(filter, options);
    result.docs = result.docs.map(p => new ProductDTO(p.toObject()));
    return result;
  }
}

module.exports = ProductRepository;
