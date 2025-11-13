require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./src/db');

const authRoutes = require('./src/routes/authRoutes');
const itemRoutes = require('./src/routes/itemRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/items', itemRoutes);

app.get('/', (req, res) => res.json({ message: "Inventory API ready" }));

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});
