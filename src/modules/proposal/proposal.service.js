import { HttpError } from '../../utils/httpError.js';

export const create = async (data, ProposalModel) => {
  if (!data.title || data.title.trim().length < 5) throw new HttpError('Título deve ter no mínimo 5 caracteres.', 400);
  if (!data.summary || data.summary.trim().length < 10) throw new HttpError('Resumo deve ter no mínimo 10 caracteres.', 400);
  if (!data.politicianId) throw new HttpError('Político vinculado é obrigatório.', 400);
  const proposal = await ProposalModel.create({ title: data.title.trim(), summary: data.summary.trim(), status: data.status || 'active', politicianId: Number(data.politicianId) });
  return { message: 'Proposta cadastrada com sucesso!', proposal };
};

export const favorite = async (userId, targetType, targetId, FavoriteModel) => {
  if (!userId) throw new HttpError('Usuário autenticado é obrigatório.', 401);
  if (!['politician', 'proposal'].includes(targetType)) throw new HttpError('Tipo de favorito inválido.', 400);
  const existing = await FavoriteModel.findOne({ where: { userId, targetType, targetId } });
  if (existing) return { message: 'Favorito já cadastrado.', favorite: existing };
  const favorite = await FavoriteModel.create({ userId, targetType, targetId });
  return { message: 'Favorito adicionado com sucesso!', favorite };
};
