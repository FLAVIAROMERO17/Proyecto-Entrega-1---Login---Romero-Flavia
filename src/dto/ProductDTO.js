
class ProductDTO {
  constructor({ _id, title, description, price, category, stock, code, status, thumbnails }) {
    this.id = _id;
    this.title = title;
    this.description = description;
    this.price = price;
    this.category = category;
    this.stock = stock;
    this.code = code;
    this.status = status;
    this.thumbnails = thumbnails;
  }
}

module.exports = ProductDTO;
