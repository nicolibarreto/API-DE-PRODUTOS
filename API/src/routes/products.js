const express = require('express');

const controller = require('../controllers/productsController');

const router = express.Router();

function asyncHandler(handler) {
  return (req, res, next) => {
    Promise.resolve(handler(req, res, next)).catch(next);
  };
}

/**
 * @swagger
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         name:
 *           type: string
 *           example: Mechanical Keyboard
 *         description:
 *           type: string
 *           example: RGB keyboard with blue switches
 *         price:
 *           type: number
 *           format: float
 *           example: 129.9
 *         stock:
 *           type: integer
 *           example: 10
 *       required:
 *         - name
 *         - price
 *         - stock
 *     ProductInput:
 *       type: object
 *       properties:
 *         name:
 *           type: string
 *         description:
 *           type: string
 *         price:
 *           type: number
 *         stock:
 *           type: integer
 *       required:
 *         - name
 *         - price
 *         - stock
 */

/**
 * @swagger
 * /products:
 *   get:
 *     summary: List all products
 *     tags:
 *       - Products
 *     responses:
 *       200:
 *         description: Product list returned successfully
 */
router.get('/', asyncHandler(controller.listProducts));

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Get a product by id
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product found
 *       400:
 *         description: Invalid id
 *       404:
 *         description: Product not found
 */
router.get('/:id', asyncHandler(controller.getProduct));

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Create a product
 *     tags:
 *       - Products
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Product created
 *       400:
 *         description: Validation failed
 */
router.post('/', asyncHandler(controller.createProduct));

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Replace a product
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       200:
 *         description: Product replaced
 *       400:
 *         description: Invalid data or invalid id
 *       404:
 *         description: Product not found
 */
router.put('/:id', asyncHandler(controller.replaceProduct));

/**
 * @swagger
 * /products/{id}:
 *   patch:
 *     summary: Partially update a product
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               description:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Product updated
 *       400:
 *         description: Invalid data or invalid id
 *       404:
 *         description: Product not found
 */
router.patch('/:id', asyncHandler(controller.updateProduct));

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags:
 *       - Products
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Product deleted
 *       400:
 *         description: Invalid id
 *       404:
 *         description: Product not found
 */
router.delete('/:id', asyncHandler(controller.deleteProduct));

module.exports = router;
