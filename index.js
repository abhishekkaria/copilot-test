const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json()); // Middleware to parse JSON bodies

// In-memory products list
let products = [
  { id: 1, name: 'T-shirt', price: 20 },
  { id: 2, name: 'Shoes', price: 50 }
];

// ✅ GET /products - List all products
app.get('/products', (req, res) => {
  res.json(products);
});

// ✅ POST /products - Add a new product
app.post('/products', (req, res) => {
  const { name, price } = req.body;
  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  const newProduct = {
    id: products.length + 1,
    name,
    price
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// ✅ POST /checkout - Simulate a checkout
app.post('/checkout', (req, res) => {
  const { productIds } = req.body;
  if (!Array.isArray(productIds)) {
    return res.status(400).json({ message: 'productIds must be an array' });
  }

  const items = products.filter(p => productIds.includes(p.id));
  const total = items.reduce((sum, item) => sum + item.price, 0);

  res.json({
    items,
    total,
    message: 'Checkout successful'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
