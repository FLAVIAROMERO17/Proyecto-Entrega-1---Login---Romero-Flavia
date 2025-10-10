const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { io } = require('../../server');
const passport = require('passport');
const { authorize } = require('../middlewares/authorize');

// GET with pagination, filtering, sorting
router.get('/', async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;

    let filter = {};
    if (query) {
      if (query === 'true' || query === 'false') {
        filter.status = query === 'true';
      } else {
        filter.category = query;
      }
    }

    const options = {
      limit: parseInt(limit),
      page: parseInt(page),
      lean: true
    };
    if (sort) options.sort = { price: sort === 'asc' ? 1 : -1 };

    const result = await Product.paginate(filter, options);

    // build links
    const base = '/api/products';
    const buildLink = (p) => `${base}?page=${p}&limit=${options.limit}${sort ? `&sort=${sort}` : ''}${query ? `&query=${query}` : ''}`;

    res.json({
      status: 'success',
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? buildLink(result.prevPage) : null,
      nextLink: result.hasNextPage ? buildLink(result.nextPage) : null
    });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

// GET by id
router.get('/:pid', async (req, res) => {
  try {
    const product = await Product.findById(req.params.pid).lean();
    if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST create
router.post(
  '/',
  passport.authenticate('jwt', { session: false }),
  authorize('admin'),
  async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    // emit update for realtime view
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    req.io.emit('productsUpdated', products);
    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT update
router.put('/:pid', async (req, res) => {
  try {
    if ('_id' in req.body || 'id' in req.body) delete req.body._id, delete req.body.id;
    const updated = await Product.findByIdAndUpdate(req.params.pid, req.body, { new: true, lean: true });
    if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    io.emit('productsUpdated', products);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE remove
router.delete('/:pid', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.pid);
    if (!deleted) return res.status(404).json({ error: 'Producto no encontrado' });
    const products = await Product.find().sort({ createdAt: -1 }).lean();
    io.emit('productsUpdated', products);
    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
