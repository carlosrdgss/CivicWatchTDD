import bcrypt from 'bcryptjs';
import { HttpError } from '../../utils/httpError.js';

const normalizeEmail = (email = '') => email.trim().toLowerCase();

export const register = async (data, UserModel) => {
  const { name, password, confirmPassword, role = 'user' } = data;
  const email = normalizeEmail(data.email);
  if (!name || name.trim().length < 3) throw new HttpError('Nome deve ter no mínimo 3 caracteres.', 400);
  if (!email.includes('@')) throw new HttpError('E-mail inválido.', 400);
  if (password !== confirmPassword) throw new HttpError('As senhas não coincidem.', 400);
  if (!password || password.length < 8) throw new HttpError('A senha deve ter no mínimo 8 caracteres.', 400);
  if (!['user', 'admin'].includes(role)) throw new HttpError('Perfil inválido.', 400);
  const existing = await UserModel.findOne({ where: { email } });
  if (existing) throw new HttpError('Este e-mail já está cadastrado.', 409);
  const hash = await bcrypt.hash(password, 10);
  const user = await UserModel.create({ name: name.trim(), email, password: hash, role, active: true });
  return { message: 'Usuário criado com sucesso!', user: sanitizeUser(user) };
};

export const login = async (data, UserModel) => {
  const email = normalizeEmail(data.email);
  if (!email || !data.password) throw new HttpError('E-mail e senha são obrigatórios.', 400);
  const user = await UserModel.findOne({ where: { email } });
  if (!user) throw new HttpError('Credenciais inválidas.', 401);
  if (user.active === false) throw new HttpError('Usuário bloqueado.', 403);
  const ok = await bcrypt.compare(data.password, user.password);
  if (!ok) throw new HttpError('Credenciais inválidas.', 401);
  return { message: 'Login realizado com sucesso!', user: sanitizeUser(user) };
};

export const sanitizeUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  active: user.active
});
