import * as service from './proposal.service.js';
import Proposal from './proposal.model.js';
import Favorite from './favorite.model.js';
export const create = async (req, res) => { try { res.status(201).json(await service.create(req.body, Proposal)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
export const favorite = async (req, res) => { try { res.status(201).json(await service.favorite(req.session.user?.id, req.body.targetType, req.body.targetId, Favorite)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
