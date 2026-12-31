const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// In-memory product database
let products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 55000, quantity: 10 },
  { id: 2, name: 'Wireless Mouse', category: 'Electronics', price: 800, quantity: 50 },
  { id: 3, name: 'Office Chair', category: 'Furniture', price: 7500, quantity: 15 }
];
let nextId = 4;

// 1. GET /products - Display all products
app.get('/products', (req, res) => {
  res.json(products);
});

// 2. GET /products/category/:category - Filter products by category
app.get('/products/category/:category', (req, res) => {
  const category = req.params.category.toLowerCase();
  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category
  );

  if (filtered.length === 0) {
    return res.status(404).json({
      error: `No products found in category '${req.params.category}'.`
    });
  }

  res.json(filtered);
});

// 3. GET /products/:id - Display a particular product
app.get('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      error: `Product with ID ${req.params.id} not found.`
    });
  }

  res.json(product);
});

// 4. POST /products - Add a new product
app.post('/products', (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      error: 'Fields name, category, price, and quantity are required.'
    });
  }

  const newProduct = {
    id: nextId++,
    name,
    category,
    price: Number(price),
    quantity: Number(quantity)
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// 5. PUT /products/:id - Update an existing product
app.put('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      error: `Product with ID ${req.params.id} not found.`
    });
  }

  const { name, category, price, quantity } = req.body;
  product.name = name ?? product.name;
  product.category = category ?? product.category;
  product.price = price !== undefined ? Number(price) : product.price;
  product.quantity = quantity !== undefined ? Number(quantity) : product.quantity;

  res.json(product);
});

// 6. DELETE /products/:id - Delete a product
app.delete('/products/:id', (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      error: `Product with ID ${req.params.id} not found.`
    });
  }

  const deletedProduct = products.splice(index, 1)[0];
  res.json({
    message: `Product with ID ${id} deleted successfully.`,
    product: deletedProduct
  });
});

app.listen(PORT, () => {
  console.log(`Product Management API running at http://localhost:${PORT}`);
});