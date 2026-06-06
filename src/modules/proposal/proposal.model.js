import { DataTypes } from 'sequelize';
import sequelize from '../../config/database.js';
import Politician from '../politician/politician.model.js';

const Proposal = sequelize.define('Proposal', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  title: { type: DataTypes.STRING, allowNull: false },
  summary: { type: DataTypes.TEXT, allowNull: false },
  status: { type: DataTypes.ENUM('draft', 'active', 'approved', 'rejected', 'archived'), defaultValue: 'active' },
  politicianId: { type: DataTypes.INTEGER, allowNull: false }
}, { tableName: 'proposals' });

Proposal.belongsTo(Politician, { foreignKey: 'politicianId', as: 'politician' });
Politician.hasMany(Proposal, { foreignKey: 'politicianId', as: 'proposals' });
export default Proposal;
