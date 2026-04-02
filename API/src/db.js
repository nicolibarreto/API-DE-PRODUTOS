const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const dataDirectory = path.join(__dirname, '..', 'data');
const databasePath = path.join(dataDirectory, 'products.db');

const createProductsTableSql = `
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT DEFAULT '',
  price REAL NOT NULL CHECK(price > 0),
  stock INTEGER NOT NULL CHECK(stock >= 0)
);
`;

if (!fs.existsSync(dataDirectory)) {
  fs.mkdirSync(dataDirectory, { recursive: true });
}

const db = new sqlite3.Database(databasePath, (error) => {
  if (error) {
    console.error('Failed to open the database:', error.message);
    process.exit(1);
  }

  console.log(`SQLite database connected at ${databasePath}`);
});

// Keep schema creation close to the connection setup so startup stays predictable.
db.run(createProductsTableSql, (error) => {
  if (error) {
    console.error('Failed to create the products table:', error.message);
    process.exit(1);
  }
});

module.exports = db;
