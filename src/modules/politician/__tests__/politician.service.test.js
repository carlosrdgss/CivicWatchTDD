import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as service from '../politician.service.js';
describe('Politician Service', () => {
 let Model;
 beforeEach(() => { Model = { create: vi.fn(), findAll: vi.fn(), findByPk: vi.fn() }; });
 const data = { name: 'Ana Souza', party: 'abc', office: 'Vereadora', state: 'rs', categoryId: 1 };
 it('cadastra político válido', async () => { Model.create.mockResolvedValue({ id: 1, ...data }); const r = await service.create(data, Model); expect(r.message).toBe('Perfil político cadastrado com sucesso!'); });
 it('rejeita nome ausente', async () => { await expect(service.create({ ...data, name: '' }, Model)).rejects.toThrow('Nome do político é obrigatório.'); });
 it('rejeita partido ausente', async () => { await expect(service.create({ ...data, party: '' }, Model)).rejects.toThrow('Partido é obrigatório.'); });
 it('rejeita UF inválida', async () => { await expect(service.create({ ...data, state: 'rss' }, Model)).rejects.toThrow('UF deve possuir 2 letras.'); });
 it('lista por categoria e UF', async () => { Model.findAll.mockResolvedValue([]); await service.list({ categoryId: '1', state: 'rs' }, Model); expect(Model.findAll).toHaveBeenCalledWith({ where: { categoryId: 1, state: 'RS' }, order: [['name', 'ASC']] }); });
 it('atualiza político existente', async () => { const p = { update: vi.fn().mockResolvedValue(true) }; Model.findByPk.mockResolvedValue(p); const r = await service.update(1, { party: 'XYZ' }, Model); expect(r.message).toContain('atualizado'); });
 it('não atualiza político inexistente', async () => { Model.findByPk.mockResolvedValue(null); await expect(service.update(99, {}, Model)).rejects.toThrow('Político não encontrado.'); });
 it('remove político existente', async () => { const p = { destroy: vi.fn().mockResolvedValue(true) }; Model.findByPk.mockResolvedValue(p); const r = await service.remove(1, Model); expect(r.message).toContain('removido'); });
});
