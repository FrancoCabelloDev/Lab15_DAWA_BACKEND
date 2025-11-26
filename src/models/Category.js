const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Category = sequelize.define('Category', {
    nombre: { type: DataTypes.STRING, allowNull: false }
}, { 
    tableName: 'categories', // Alinea con la FK existente en products
    timestamps: false,
    freezeTableName: true    // Evita pluralización con mayúsculas
});

module.exports = Category;
