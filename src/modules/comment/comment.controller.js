import * as service from './comment.service.js';
import Comment from './comment.model.js';
import Note from './note.model.js';
export const comment = async (req, res) => { try { res.status(201).json(await service.addComment({ ...req.body, userId: req.session.user?.id }, Comment)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
export const note = async (req, res) => { try { res.status(201).json(await service.addNote({ ...req.body, userId: req.session.user?.id }, Note)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
export const moderate = async (req, res) => { try { res.status(200).json(await service.moderate(req.params.id, req.body.approved, Comment)); } catch (e) { res.status(e.statusCode || 500).json({ error: e.message }); } };
