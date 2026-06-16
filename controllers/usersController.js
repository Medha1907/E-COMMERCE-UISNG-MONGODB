const users = require('../services/usersService');

async function list(req, res, next) {
  try { res.json(await users.listUsers()); } catch (err) { next(err); }
}

async function get(req, res, next) {
  try {
    const u = await users.getUser(req.params.id);
    if (!u) return res.status(404).json({ error: 'User not found' });
    res.json(u);
  } catch (err) { next(err); }
}

async function create(req, res, next) {
  try { const u = await users.createUser(req.body); res.status(201).json(u); } catch (err) { next(err); }
}

async function update(req, res, next) {
  try {
    const u = await users.updateUser(req.params.id, req.body);
    if (!u) return res.status(404).json({ error: 'User not found' });
    res.json(u);
  } catch (err) { next(err); }
}

async function remove(req, res, next) {
  try {
    const ok = await users.deleteUser(req.params.id);
    if (!ok) return res.status(404).json({ error: 'User not found' });
    res.status(204).end();
  } catch (err) { next(err); }
}

module.exports = { list, get, create, update, remove };
