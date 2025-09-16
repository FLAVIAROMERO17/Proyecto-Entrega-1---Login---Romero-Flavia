const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Cart = require('../models/Cart');

// Home simple
router.get('/', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  res.render('home', { products });
});

// Real-time products
router.get('/realtimeproducts', async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 }).lean();
  res.render('realTimeProducts', { products });
});

// Products with pagination for views
router.get('/products', async (req, res) => {
  const { page = 1, limit = 10, sort, query } = req.query;
  let filter = {};
  if (query) {
    if (query === 'true' || query === 'false') {
      filter.status = query === 'true';
    } else {
      filter.category = query;
    }
  }
  const options = {
    page: parseInt(page),
    limit: parseInt(limit),
    sort: sort ? { price: sort === 'asc' ? 1 : -1 } : undefined,
    lean: true
  };
  const result = await Product.paginate(filter, options);
  const base = '/products';
  const qs = (p) => `${base}?page=${p}&limit=${options.limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}`;
  res.render('products', {
    products: result.docs,
    page: result.page,
    totalPages: result.totalPages,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevLink: result.hasPrevPage ? qs(result.prevPage) : null,
    nextLink: result.hasNextPage ? qs(result.nextPage) : null
  });
});

// Product detail
router.get('/products/:pid', async (req, res) => {
  const product = await Product.findById(req.params.pid).lean();
  if (!product) return res.status(404).send('Producto no encontrado');
  res.render('productDetail', { product });
});

// Cart view
router.get('/carts/:cid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid).populate('products.product').lean();
  if (!cart) return res.status(404).send('Carrito no encontrado');
  res.render('cart', { cart });
});

module.exports = router;
