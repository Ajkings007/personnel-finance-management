const express = require('express');
const cors = require('cors')


const authRoutes = require('./routes/authRoutes');
const accountRoutes = require('./routes/accountRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const budgetRoutes = require('./routes/budgetRoutes');
const recurringRoutes = require('./routes/recurringRoutes');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }))

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:8081', 'http://10.0.2.2:8081', '*'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}))
app.use('/auth', authRoutes);
app.use('/accounts', accountRoutes);
app.use('/categories', categoryRoutes);
app.use('/transactions', transactionRoutes);
app.use('/budgets', budgetRoutes);
app.use('/recurring', recurringRoutes);

app.listen(5000, () => {
  console.log('Server running on port 5000');
});
