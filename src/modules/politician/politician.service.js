import { HttpError } from '../../utils/httpError.js';

export const create = async (data, PoliticianModel) => {
  validate(data);
  const politician = await PoliticianModel.create({
    name: data.name.trim(), party: data.party.trim().toUpperCase(), office: data.office.trim(),
    state: data.state.trim().toUpperCase(), biography: data.biography || '', categoryId: Number(data.categoryId)
  });
  return { message: 'Perfil político cadastrado com sucesso!', politician };
};

export const list = async (filters, PoliticianModel) => {
  const where = {};
  if (filters?.categoryId) where.categoryId = Number(filters.categoryId);
  if (filters?.state) where.state = filters.state.toUpperCase();
  return PoliticianModel.findAll({ where, order: [['name', 'ASC']] });
};

export const update = async (id, data, PoliticianModel) => {
  const politician = await PoliticianModel.findByPk(id);
  if (!politician) throw new HttpError('Político não encontrado.', 404);
  await politician.update(data);
  return { message: 'Perfil político atualizado com sucesso!', politician };
};

export const remove = async (id, PoliticianModel) => {
  const politician = await PoliticianModel.findByPk(id);
  if (!politician) throw new HttpError('Político não encontrado.', 404);
  await politician.destroy();
  return { message: 'Perfil político removido com sucesso.' };
};

const validate = (data) => {
  if (!data.name || data.name.trim().length < 3) throw new HttpError('Nome do político é obrigatório.', 400);
  if (!data.party) throw new HttpError('Partido é obrigatório.', 400);
  if (!data.office) throw new HttpError('Cargo é obrigatório.', 400);
  if (!data.state || data.state.length !== 2) throw new HttpError('UF deve possuir 2 letras.', 400);
  if (!data.categoryId) throw new HttpError('Categoria é obrigatória.', 400);
};
