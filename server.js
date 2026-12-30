require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');

connectDB()
  .then(() => app.listen(process.env.PORT || 5000, () => console.log(`PARKSHARE running on http://localhost:${process.env.PORT || 5000}`)))
  .catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
