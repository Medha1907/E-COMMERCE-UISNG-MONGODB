const products = require('../services/productsService');

async function list(req, res, next) {
  try {
    const items = await products.listProducts();
    res.json(items);
  } catch (err) { next(err); }
}

async function get(req, res, next) {
  try {
    const item = await products.getProduct(req.params.id);
    if (!item) return res.status(404).json({ error: 'Product not found' });
    res.json(item);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const product = await products.createProduct(req.body);
    res.status(201).json(product);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const p = await products.updateProduct(req.params.id, req.body);
    if (!p) return res.status(404).json({ error: 'Product not found' });
    res.json(p);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const ok = await products.deleteProduct(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Product not found' });
    res.status(204).end();
  } catch (err) { next(err); }
}

module.exports = { list, get, create, update, remove };
