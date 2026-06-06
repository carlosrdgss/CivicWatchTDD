import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';
import User from '../auth/user.model.js';
import Politician from '../politician/politician.model.js';

const Comment = sequelize.define('Comment', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  text: { type: DataTypes.TEXT, allowNull: false },
  rating: { type: DataTypes.INTEGER, allowNull: false },
  moderated: { type: DataTypes.BOOLEAN, defaultValue: false },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  politicianId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'comments' });
Comment.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Comment.belongsTo(Politician, { foreignKey: 'politicianId', as: 'politician' });
export default Comment;
