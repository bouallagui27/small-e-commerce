const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Product = sequelize.define('Product', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  price: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT
  },
  image: {
    type: DataTypes.STRING // هوني نحطو رابط تصويرة الوردة
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 10
  },
    category: {
    type: DataTypes.ENUM('WEDDING', 'ANNIVERSARY', 'GIFTS'),
    allowNull: false
  }
});

module.exports = Product;