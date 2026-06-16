const { ObjectId } = require('mongodb');
const { getDB } = require('../db/connection');

async function listProducts() {
  const db = getDB();
  return await db.collection('products').find({}).toArray();
}

async function getProduct(id) {
  const db = getDB();
  try {
    return await db.collection('products').findOne({ _id: new ObjectId(id) });
  } catch {
    return null;
  }
}

async function createProduct(data) {
  const db = getDB();
  const result = await db.collection('products').insertOne(data);
  return { _id: result.insertedId, ...data };
}

async function updateProduct(id, changes) {
  const db = getDB();
  try {
    const result = await db.collection('products').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: changes },
      { returnDocument: 'after' }
    );
    return result.value;
  } catch {
    return null;
  }
}

async function deleteProduct(id) {
  const db = getDB();
  try {
    const result = await db.collection('products').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  } catch {
    return false;
  }
}

module.exports = { listProducts, getProduct, createProduct, updateProduct, deleteProduct };
