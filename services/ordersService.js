const { ObjectId } = require('mongodb');
const { getDB } = require('../db/connection');
const productsService = require('./productsService');

async function listOrders() {
  const db = getDB();
  return await db.collection('orders').find({}).toArray();
}

async function getOrder(id) {
  const db = getDB();
  try {
    return await db.collection('orders').findOne({ _id: new ObjectId(id) });
  } catch {
    return null;
  }
}

async function calculateTotal(items) {
  // items: [{ productId, quantity }]
  let total = 0;
  for (const it of items) {
    const prod = await productsService.getProduct(it.productId);
    const price = prod ? (prod.price || 0) : 0;
    total += price * (it.quantity || 1);
  }
  return total;
}

async function createOrder({ userId, items = [], status = 'pending' }) {
  const db = getDB();
  const total = await calculateTotal(items);
  const order = {
    userId: new ObjectId(userId),
    items,
    status,
    total,
    createdAt: new Date()
  };
  const result = await db.collection('orders').insertOne(order);
  return { _id: result.insertedId, ...order };
}

async function updateOrder(id, changes) {
  const db = getDB();
  try {
    const updateData = { ...changes };
    if (updateData.items) {
      updateData.total = await calculateTotal(updateData.items);
    }
    const result = await db.collection('orders').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );
    return result.value;
  } catch {
    return null;
  }
}

async function deleteOrder(id) {
  const db = getDB();
  try {
    const result = await db.collection('orders').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  } catch {
    return false;
  }
}

module.exports = { listOrders, getOrder, createOrder, updateOrder, deleteOrder, calculateTotal };
