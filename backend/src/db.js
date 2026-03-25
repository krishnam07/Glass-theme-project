const mongoose = require('mongoose');

async function initializeDatabase() {
  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/digital-contact';

  await mongoose.connect(mongoUri);
}

module.exports = {
  mongoose,
  initializeDatabase,
};
