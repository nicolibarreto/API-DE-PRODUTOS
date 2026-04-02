function hasOwnProperty(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
}

function validateProduct(data, allowPartial = false) {
  const payload = data ?? {};
  const errors = [];

  if (!allowPartial || hasOwnProperty(payload, 'name')) {
    if (typeof payload.name !== 'string' || payload.name.trim().length === 0) {
      errors.push('name must be a non-empty string');
    }
  }

  if (!allowPartial || hasOwnProperty(payload, 'price')) {
    if (typeof payload.price !== 'number' || Number.isNaN(payload.price) || payload.price <= 0) {
      errors.push('price must be a number greater than 0');
    }
  }

  if (!allowPartial || hasOwnProperty(payload, 'stock')) {
    if (!Number.isInteger(payload.stock) || payload.stock < 0) {
      errors.push('stock must be an integer greater than or equal to 0');
    }
  }

  return errors;
}

module.exports = { validateProduct };
