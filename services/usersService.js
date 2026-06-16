const { ObjectId } = require('mongodb');
const { getDB } = require('../db/connection');

async function listUsers() {
  const db = getDB();
  return await db.collection('users').find({}).toArray();
}

async function getUser(id) {
  const db = getDB();
  try {
    return await db.collection('users').findOne({ _id: new ObjectId(id) });
  } catch {
    return null;
  }
}

async function createUser(data) {
  const db = getDB();
  const result = await db.collection('users').insertOne(data);
  return { _id: result.insertedId, ...data };
}

async function updateUser(id, changes) {
  const db = getDB();
  try {
    const result = await db.collection('users').findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: changes },
      { returnDocument: 'after' }
    );
    return result.value;
  } catch {
    return null;
  }
}

async function deleteUser(id) {
  const db = getDB();
  try {
    const result = await db.collection('users').deleteOne({ _id: new ObjectId(id) });
    return result.deletedCount > 0;
  } catch {
    return false;
  }
}

module.exports = { listUsers, getUser, createUser, updateUser, deleteUser };
