require('dotenv').config();
const express = require('express');
const pool = require('./config/db');
const app = express();
app.use(express.json());

async function testConnexion() {
  let connection;
  try {
    connection = await pool.getConnection();
    console.log('Connexion MySQL OK');
  } catch (error) {
    console.log('Erreur MySQL :', error.message);
  } finally {
    if (connection) connection.release();
  }
}

testConnexion();

app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/categories', require('./routes/categoryRoutes'));
const errorHandler = require('./middlewares/errorHandler');
app.use(errorHandler);

app.listen(process.env.PORT, () => console.log(`Server running on port ${process.env.PORT}`));