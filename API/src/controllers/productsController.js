const db = require('../db');
const { validateProduct } = require('../validators/productValidator');

function dbAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (error, rows) => {
      if (error) {
        return reject(error);
      }

      resolve(rows);
    });
  });
}

function dbGet(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (error, row) => {
      if (error) {
        return reject(error);
      }

      resolve(row);
    });
  });
}

function dbRun(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function onRun(error) {
      if (error) {
        return reject(error);
      }

      resolve({ id: this.lastID, changes: this.changes });
    });
  });
}

function parseProductId(rawId) {
  const id = Number.parseInt(rawId, 10);
  return Number.isInteger(id) && id > 0 ? id : null;
}

function normalizeProductInput(input, baseProduct = {}) {
  return {
    name: input.name !== undefined ? input.name.trim() : baseProduct.name,
    description: input.description !== undefined ? String(input.description) : (baseProduct.description ?? ''),
    price: input.price !== undefined ? input.price : baseProduct.price,
    stock: input.stock !== undefined ? input.stock : baseProduct.stock
  };
}

function sendInvalidId(res) {
  return res.status(400).json({ error: 'Invalid product id' });
}

async function findProductById(id) {
  return dbGet('SELECT * FROM products WHERE id = ?', [id]);
}

async function listProducts(req, res) {
  const products = await dbAll('SELECT * FROM products ORDER BY id ASC');
  return res.json({ data: products });
}

async function getProduct(req, res) {
  const id = parseProductId(req.params.id);

  if (!id) {
    return sendInvalidId(res);
  }

  const product = await findProductById(id);

  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }

  return res.json({ data: product });
}

async function createProduct(req, res) {
  const errors = validateProduct(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const product = normalizeProductInput(req.body);
  const insertSql = `
    INSERT INTO products (name, description, price, stock)
    VALUES (?, ?, ?, ?)
  `;

  const result = await dbRun(insertSql, [
    product.name,
    product.description,
    product.price,
    product.stock
  ]);

  const createdProduct = await findProductById(result.id);
  return res.status(201).json({ data: createdProduct });
}

async function replaceProduct(req, res) {
  const id = parseProductId(req.params.id);

  if (!id) {
    return sendInvalidId(res);
  }

  const existingProduct = await findProductById(id);

  if (!existingProduct) {
    return res.status(404).json({ error: 'Product not found' });
  }

  const errors = validateProduct(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const product = normalizeProductInput(req.body);
  const updateSql = `
    UPDATE products
    SET name = ?, description = ?, price = ?, stock = ?
    WHERE id = ?
  `;

  await dbRun(updateSql, [
    product.name,
    product.description,
    product.price,
    product.stock,
    id
  ]);

  const updatedProduct = await findProductById(id);
  return res.json({ data: updatedProduct });
}

async function updateProduct(req, res) {
  const id = parseProductId(req.params.id);

  if (!id) {
    return sendInvalidId(res);
  }

  const existingProduct = await findProductById(id);

  if (!existingProduct) {
    return res.status(404).json({ error: 'Product not found' });
  }

  if (Object.keys(req.body ?? {}).length === 0) {
    return res.status(400).json({ error: 'Send at least one field to update' });
  }

  const errors = validateProduct(req.body, true);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const product = normalizeProductInput(req.body, existingProduct);
  const updateSql = `
    UPDATE products
    SET name = ?, description = ?, price = ?, stock = ?
    WHERE id = ?
  `;

  await dbRun(updateSql, [
    product.name,
    product.description,
    product.price,
    product.stock,
    id
  ]);

  const updatedProduct = await findProductById(id);
  return res.json({ data: updatedProduct });
}

async function deleteProduct(req, res) {
  const id = parseProductId(req.params.id);

  if (!id) {
    return sendInvalidId(res);
  }

  const existingProduct = await findProductById(id);

  if (!existingProduct) {
    return res.status(404).json({ error: 'Product not found' });
  }

  await dbRun('DELETE FROM products WHERE id = ?', [id]);
  return res.json({ data: existingProduct });
}

module.exports = {
  listProducts,
  getProduct,
  createProduct,
  replaceProduct,
  updateProduct,
  deleteProduct
};
