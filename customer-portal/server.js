require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const authRoutes = require('./routes/auth');
const salesforceRoutes = require('./routes/salesforce');
const customerRoutes = require('./routes/customer');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/auth', authRoutes);
app.use('/api/salesforce', salesforceRoutes);
app.use('/api/customer', customerRoutes);

// SPA-style: named routes return their HTML file
['/', '/index'].forEach((r) => app.get(r, (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html'))));
['/products'].forEach((r) => app.get(r, (req, res) => res.sendFile(path.join(__dirname, 'public', 'products.html'))));
['/login'].forEach((r) => app.get(r, (req, res) => res.sendFile(path.join(__dirname, 'public', 'login.html'))));
['/register'].forEach((r) => app.get(r, (req, res) => res.sendFile(path.join(__dirname, 'public', 'register.html'))));
['/dashboard'].forEach((r) => app.get(r, (req, res) => res.sendFile(path.join(__dirname, 'public', 'dashboard.html'))));

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n  ✦  Customer Portal  →  http://localhost:${PORT}\n`);
});
