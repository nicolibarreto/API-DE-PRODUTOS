# Products API

Simple REST API for product management using Express and SQLite.

## Features

- Product CRUD
- Input validation
- SQLite local persistence
- Swagger UI documentation
- Automatic fallback to the next free port when `3000` is busy

## Project Structure

```text
API/
|-- data/
|-- src/
|   |-- controllers/
|   |-- routes/
|   |-- validators/
|   |-- app.js
|   |-- db.js
|   `-- swagger.js
|-- index.js
|-- package.json
`-- README.md
```

## Requirements

- Node.js installed
- npm installed

## Installation

```bash
npm install
```

## Running the Project

PowerShell may block `npm.ps1` in some Windows setups. If that happens, use:

```bash
npm.cmd start
```

Development mode:

```bash
npm.cmd run dev
```

## Default URLs

If port `3000` is free:

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api-docs`
- Health check: `http://localhost:3000/health`

If port `3000` is busy, the server automatically tries `3001`, `3002`, and so on.

## API Endpoints

### `GET /health`

Checks whether the API is running.

Response:

```json
{
  "status": "ok"
}
```

### `GET /products`

Returns all products.

### `GET /products/:id`

Returns a single product by id.

### `POST /products`

Creates a product.

Request body:

```json
{
  "name": "Mechanical Keyboard",
  "description": "RGB keyboard with blue switches",
  "price": 129.9,
  "stock": 10
}
```

### `PUT /products/:id`

Replaces a product completely.

### `PATCH /products/:id`

Updates one or more product fields.

### `DELETE /products/:id`

Deletes a product.

## Validation Rules

- `name` must be a non-empty string
- `price` must be a number greater than `0`
- `stock` must be an integer greater than or equal to `0`

## Main Response Patterns

Success:

```json
{
  "data": {}
}
```

Validation error:

```json
{
  "errors": [
    "price must be a number greater than 0"
  ]
}
```

Generic error:

```json
{
  "error": "Internal server error"
}
```

## Swagger

The Swagger UI is available at `/api-docs`.

The documentation dynamically uses the current host and port, so `Try it out` works even when the server starts on a fallback port.

## Notes About the Database

- The SQLite database file is created automatically in `data/products.db`
- The `products` table is created on startup if it does not exist

## Suggested Test Flow

1. Start the API with `npm.cmd start`
2. Open `/api-docs`
3. Create a product with `POST /products`
4. List products with `GET /products`
5. Update the created product with `PATCH /products/{id}`
6. Remove it with `DELETE /products/{id}`
