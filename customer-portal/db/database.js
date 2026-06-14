const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');

function readFile(filename) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return [];
  }
}

function writeFile(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

const db = {
  users: {
    findAll: () => readFile('users.json'),
    findById: (id) => readFile('users.json').find((u) => u.id === id),
    findByEmail: (email) =>
      readFile('users.json').find((u) => u.email.toLowerCase() === email.toLowerCase()),
    create: (user) => {
      const users = readFile('users.json');
      users.push(user);
      writeFile('users.json', users);
      return user;
    },
    update: (id, updates) => {
      const users = readFile('users.json');
      const idx = users.findIndex((u) => u.id === id);
      if (idx === -1) return null;
      users[idx] = { ...users[idx], ...updates, updatedAt: new Date().toISOString() };
      writeFile('users.json', users);
      return users[idx];
    },
  },

  orders: {
    findByUserId: (userId) => readFile('orders.json').filter((o) => o.userId === userId),
    create: (order) => {
      const orders = readFile('orders.json');
      orders.push(order);
      writeFile('orders.json', orders);
      return order;
    },
    update: (id, updates) => {
      const orders = readFile('orders.json');
      const idx = orders.findIndex((o) => o.id === id);
      if (idx === -1) return null;
      orders[idx] = { ...orders[idx], ...updates, updatedAt: new Date().toISOString() };
      writeFile('orders.json', orders);
      return orders[idx];
    },
  },

  bank: {
    findByUserId: (userId) => readFile('bank.json').find((b) => b.userId === userId),
    upsert: (userId, bankData) => {
      const records = readFile('bank.json');
      const idx = records.findIndex((b) => b.userId === userId);
      const record = { ...bankData, userId, updatedAt: new Date().toISOString() };
      if (idx === -1) {
        records.push(record);
      } else {
        records[idx] = record;
      }
      writeFile('bank.json', records);
      return record;
    },
  },
};

module.exports = db;
