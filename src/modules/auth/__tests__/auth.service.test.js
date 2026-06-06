import { describe, it, expect, beforeEach, vi } from 'vitest';
import bcrypt from 'bcryptjs';
import * as service from '../auth.service.js';

describe('Auth Service - Cadastro e Login', () => {
  let UserModel;
  const valid = { name: 'Maria Silva', email: 'MARIA@TEST.COM', password: '12345678', confirmPassword: '12345678' };
  beforeEach(() => { UserModel = { findOne: vi.fn(), create: vi.fn() }; });
  it('cria usuário com dados válidos', async () => { UserModel.findOne.mockResolvedValue(null); UserModel.create.mockResolvedValue({ id: 1, name: 'Maria Silva', email: 'maria@test.com', role: 'user', active: true }); const r = await service.register(valid, UserModel); expect(r).toHaveProperty('message'); expect(r.user.password).toBeUndefined(); });
  it('normaliza e-mail para minúsculo', async () => { UserModel.findOne.mockResolvedValue(null); UserModel.create.mockResolvedValue({ id: 1, name: 'Maria Silva', email: 'maria@test.com', role: 'user', active: true }); await service.register(valid, UserModel); expect(UserModel.findOne).toHaveBeenCalledWith({ where: { email: 'maria@test.com' } }); });
  it('rejeita nome curto', async () => { await expect(service.register({ ...valid, name: 'Al' }, UserModel)).rejects.toThrow('Nome deve ter no mínimo 3 caracteres.'); });
  it('rejeita e-mail inválido', async () => { await expect(service.register({ ...valid, email: 'x' }, UserModel)).rejects.toThrow('E-mail inválido.'); });
  it('rejeita senhas diferentes', async () => { await expect(service.register({ ...valid, confirmPassword: '87654321' }, UserModel)).rejects.toThrow('As senhas não coincidem.'); });
  it('rejeita senha curta', async () => { await expect(service.register({ ...valid, password: '123', confirmPassword: '123' }, UserModel)).rejects.toThrow('A senha deve ter no mínimo 8 caracteres.'); });
  it('rejeita perfil inválido', async () => { await expect(service.register({ ...valid, role: 'root' }, UserModel)).rejects.toThrow('Perfil inválido.'); });
  it('rejeita e-mail duplicado', async () => { UserModel.findOne.mockResolvedValue({ id: 9 }); await expect(service.register(valid, UserModel)).rejects.toThrow('Este e-mail já está cadastrado.'); });
  it('gera hash de senha antes de salvar', async () => { UserModel.findOne.mockResolvedValue(null); UserModel.create.mockResolvedValue({ id: 2, name: 'Maria Silva', email: 'maria@test.com', role: 'user', active: true }); await service.register(valid, UserModel); const saved = UserModel.create.mock.calls[0][0]; expect(saved.password).not.toBe('12345678'); expect(await bcrypt.compare('12345678', saved.password)).toBe(true); });
  it('faz login com credenciais corretas', async () => { const hash = await bcrypt.hash('12345678', 10); UserModel.findOne.mockResolvedValue({ id: 1, name: 'Maria', email: 'maria@test.com', password: hash, role: 'user', active: true }); const r = await service.login({ email: 'maria@test.com', password: '12345678' }, UserModel); expect(r.user).toHaveProperty('id', 1); });
  it('rejeita login sem campos obrigatórios', async () => { await expect(service.login({ email: '' }, UserModel)).rejects.toThrow('E-mail e senha são obrigatórios.'); });
  it('rejeita usuário inexistente', async () => { UserModel.findOne.mockResolvedValue(null); await expect(service.login({ email: 'a@b.com', password: '12345678' }, UserModel)).rejects.toThrow('Credenciais inválidas.'); });
  it('rejeita usuário bloqueado', async () => { UserModel.findOne.mockResolvedValue({ active: false }); await expect(service.login({ email: 'a@b.com', password: '12345678' }, UserModel)).rejects.toThrow('Usuário bloqueado.'); });
  it('rejeita senha incorreta', async () => { const hash = await bcrypt.hash('correta123', 10); UserModel.findOne.mockResolvedValue({ password: hash, active: true }); await expect(service.login({ email: 'a@b.com', password: 'errada123' }, UserModel)).rejects.toThrow('Credenciais inválidas.'); });
  it('chama bcrypt.compare durante o login', async () => { const hash = await bcrypt.hash('12345678', 10); UserModel.findOne.mockResolvedValue({ id: 1, name: 'Maria', email: 'maria@test.com', password: hash, role: 'user', active: true }); const spy = vi.spyOn(bcrypt, 'compare'); await service.login({ email: 'maria@test.com', password: '12345678' }, UserModel); expect(spy).toHaveBeenCalled(); spy.mockRestore(); });
  it('sanitiza usuário sem retornar senha', () => { const safe = service.sanitizeUser({ id: 1, name: 'A', email: 'a@b.com', role: 'admin', active: true, password: 'hash' }); expect(safe.password).toBeUndefined(); expect(safe.role).toBe('admin'); });
});
