const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
require('dotenv').config();

// Corrected import paths
const authenticateToken = require('./middlewares/auth');
const userRoutes = require('./routes/userRoutes');
const credentialRoutes = require('./routes/credentialsRoutes');
const emailaccountRoutes=require('./routes/emailaccountRoutes');
const craditCardRoutes = require('./routes/craditcardRoutes');
const deviceRoutes = require('./routes/devicesRoutes');
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Corrected route paths
app.use('/api',authenticateToken);
app.use('/api/users', userRoutes);
app.use('/api/credentials', credentialRoutes); // Fixed path
app.use('/api/emailaccount',emailaccountRoutes);
app.use('/api/credit-cards', craditCardRoutes);
app.use('/api/devices',deviceRoutes);



// Test route
app.get('/', (req, res) => {
  res.send('Node.js + Express + MySQL CRUD API');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something broke!' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});