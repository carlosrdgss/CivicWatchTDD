import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';
const Note = sequelize.define('Note', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  userId: { type: DataTypes.INTEGER, allowNull: false },
  targetType: { type: DataTypes.ENUM('politician', 'proposal'), allowNull: false },
  targetId: { type: DataTypes.INTEGER, allowNull: false },
  content: { type: DataTypes.TEXT, allowNull: false },
  shared: { type: DataTypes.BOOLEAN, defaultValue: false }
}, { tableName: 'notes' });
export default Note;
