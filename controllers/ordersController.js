const orders = require('../services/ordersService');

async function list(req, res, next) {
  try { res.json(await orders.listOrders()); } catch (err) { next(err); }
}

async function get(req, res, next) {
  try {
    const o = await orders.getOrder(req.params.id);
    if (!o) return res.status(404).json({ error: 'Order not found' });
    res.json(o);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try {
    const { userId, items } = req.body;
    const o = await orders.createOrder({ userId, items });
    res.status(201).json(o);
  } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const o = await orders.updateOrder(req.params.id, req.body);
    if (!o) return res.status(404).json({ error: 'Order not found' });
    res.json(o);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const ok = await orders.deleteOrder(req.params.id);
    if (!ok) return res.status(404).json({ error: 'Order not found' });
    res.status(204).end();
  } catch (err) { next(err); }
}

async function total(req, res, next) {
  try {
    const o = await orders.getOrder(req.params.id);
    if (!o) return res.status(404).json({ error: 'Order not found' });
    res.json({ total: o.total });
  } catch (err) { next(err); }
}

module.exports = { list, get, create, update, remove, total };
