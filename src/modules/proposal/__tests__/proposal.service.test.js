import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as service from '../proposal.service.js';
describe('Proposal Service', () => {
 let Proposal, Favorite;
 beforeEach(() => { Proposal = { create: vi.fn() }; Favorite = { findOne: vi.fn(), create: vi.fn() }; });
 it('cria proposta válida', async () => { Proposal.create.mockResolvedValue({ id: 1 }); const r = await service.create({ title: 'Transparência pública', summary: 'Resumo detalhado', politicianId: 1 }, Proposal); expect(r.proposal.id).toBe(1); });
 it('rejeita título curto', async () => { await expect(service.create({ title: 'abc', summary: 'Resumo detalhado', politicianId: 1 }, Proposal)).rejects.toThrow('Título deve ter no mínimo 5 caracteres.'); });
 it('rejeita resumo curto', async () => { await expect(service.create({ title: 'Título OK', summary: 'curto', politicianId: 1 }, Proposal)).rejects.toThrow('Resumo deve ter no mínimo 10 caracteres.'); });
 it('rejeita proposta sem político', async () => { await expect(service.create({ title: 'Título OK', summary: 'Resumo detalhado' }, Proposal)).rejects.toThrow('Político vinculado é obrigatório.'); });
 it('favorita proposta', async () => { Favorite.findOne.mockResolvedValue(null); Favorite.create.mockResolvedValue({ id: 1 }); const r = await service.favorite(1, 'proposal', 2, Favorite); expect(r.message).toContain('adicionado'); });
 it('não duplica favorito', async () => { Favorite.findOne.mockResolvedValue({ id: 1 }); const r = await service.favorite(1, 'proposal', 2, Favorite); expect(r.message).toContain('já cadastrado'); });
 it('rejeita favorito sem usuário', async () => { await expect(service.favorite(null, 'proposal', 2, Favorite)).rejects.toThrow('Usuário autenticado é obrigatório.'); });
 it('rejeita tipo de favorito inválido', async () => { await expect(service.favorite(1, 'x', 2, Favorite)).rejects.toThrow('Tipo de favorito inválido.'); });
});
