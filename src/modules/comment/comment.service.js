import { HttpError } from '../../utils/httpError.js';

export const addComment = async (data, CommentModel) => {
  if (!data.userId) throw new HttpError('Usuário é obrigatório.', 401);
  if (!data.politicianId) throw new HttpError('Político é obrigatório.', 400);
  if (!data.text || data.text.trim().length < 3) throw new HttpError('Comentário deve ter no mínimo 3 caracteres.', 400);
  const rating = Number(data.rating);
  if (rating < 1 || rating > 5) throw new HttpError('Avaliação deve estar entre 1 e 5.', 400);
  const comment = await CommentModel.create({ ...data, rating, text: data.text.trim(), moderated: false });
  return { message: 'Comentário enviado para moderação.', comment };
};

export const addNote = async (data, NoteModel) => {
  if (!data.userId) throw new HttpError('Usuário é obrigatório.', 401);
  if (!['politician', 'proposal'].includes(data.targetType)) throw new HttpError('Tipo de nota inválido.', 400);
  if (!data.content || data.content.trim().length < 3) throw new HttpError('Nota deve ter no mínimo 3 caracteres.', 400);
  const note = await NoteModel.create({ ...data, content: data.content.trim(), shared: Boolean(data.shared) });
  return { message: 'Nota registrada com sucesso.', note };
};

export const moderate = async (id, approved, CommentModel) => {
  const comment = await CommentModel.findByPk(id);
  if (!comment) throw new HttpError('Comentário não encontrado.', 404);
  await comment.update({ moderated: Boolean(approved) });
  return { message: approved ? 'Comentário aprovado.' : 'Comentário ocultado.', comment };
};
