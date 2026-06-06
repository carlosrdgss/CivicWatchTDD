import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';
import Category from '../category/category.model.js';

const Politician = sequelize.define('Politician', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: { type: DataTypes.STRING, allowNull: false },
  party: { type: DataTypes.STRING, allowNull: false },
  office: { type: DataTypes.STRING, allowNull: false },
  state: { type: DataTypes.STRING(2), allowNull: false },
  biography: { type: DataTypes.TEXT },
  categoryId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'politicians' });

Politician.belongsTo(Category, { foreignKey: 'categoryId', as: 'category' });
Category.hasMany(Politician, { foreignKey: 'categoryId', as: 'politicians' });
export default Politician;
