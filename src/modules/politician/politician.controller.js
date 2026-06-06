import * as service from './politician.service.js';
import Politician from './politician.model.js';
export const create = async (req, res) => { try { res.status(201).json(await service.create(req.body, Politician)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
export const list = async (req, res) => { try { res.status(200).json(await service.list(req.query, Politician)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
export const update = async (req, res) => { try { res.status(200).json(await service.update(req.params.id, req.body, Politician)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
export const remove = async (req, res) => { try { res.status(200).json(await service.remove(req.params.id, Politician)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
