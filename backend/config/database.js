const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,      // هوني باش يقرى 'bloom' من ملف .env
  process.env.DB_USER,      // 'root'
  process.env.DB_PASSWORD,  // فارغ '' في العادة
  {
    host: process.env.DB_HOST,
    dialect: 'mariadb',
    logging: false, // باش الـ Terminal يبقى نظيف
  }
);

// تجربة الاتصال
sequelize.authenticate()
  .then(() => console.log('✅ Connection to Bloom DB successful!'))
  .catch(err => console.error('❌ Unable to connect to DB:', err));

module.exports = sequelize;