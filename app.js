const express = require('express');

const app = express();
app.use(express.json());

const products = [
  { id: 1, name: 'Notebook', price: 120 },
  { id: 2, name: 'Pen', price: 10 },
  { id: 3, name: 'Backpack', price: 799 }
];

app.get('/', (req, res) => {
  res.json({ message: 'Deployed API is running', environment: process.env.NODE_ENV || 'development' });
});

// shows that environment variables set on the host reach your code
app.get('/api/hello', (req, res) => {
  const greeting = process.env.GREETING || 'Hello';
  res.json({ message: `${greeting} from the cloud!`, time: new Date().toISOString() });
});

app.get('/api/products', (req, res) => {
  res.json({ success: true, count: products.length, data: products });
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) return res.status(404).json({ success: false, message: 'Product not found' });
  res.json({ success: true, data: product });
});

// hosts use this to check the app is alive
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
});

module.exports = app;
