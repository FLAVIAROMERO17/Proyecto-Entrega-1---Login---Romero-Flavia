const mongoose = require('mongoose');

const URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce';
mongoose.connect(URI, {
  serverSelectionTimeoutMS: 5000
})
  .then(() => console.log('✅ MongoDB conectado'))
  .catch(err => console.error('❌ Error MongoDB:', err));
