import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as service from '../comment.service.js';
describe('Comment e Note Service', () => {
 let Comment, Note;
 beforeEach(() => { Comment = { create: vi.fn(), findByPk: vi.fn() }; Note = { create: vi.fn() }; });
 it('adiciona comentário válido', async () => { Comment.create.mockResolvedValue({ id: 1 }); const r = await service.addComment({ userId:1, politicianId:1, text:'Ótima atuação', rating:5 }, Comment); expect(r.message).toContain('moderação'); });
 it('rejeita comentário sem usuário', async () => { await expect(service.addComment({ politicianId:1, text:'abc', rating:5 }, Comment)).rejects.toThrow('Usuário é obrigatório.'); });
 it('rejeita avaliação fora do intervalo', async () => { await expect(service.addComment({ userId:1, politicianId:1, text:'abc', rating:8 }, Comment)).rejects.toThrow('Avaliação deve estar entre 1 e 5.'); });
 it('adiciona nota pessoal', async () => { Note.create.mockResolvedValue({ id: 1 }); const r = await service.addNote({ userId:1, targetType:'politician', targetId:1, content:'Acompanhar votação', shared:true }, Note); expect(r.note.id).toBe(1); });
 it('rejeita tipo de nota inválido', async () => { await expect(service.addNote({ userId:1, targetType:'x', targetId:1, content:'abc' }, Note)).rejects.toThrow('Tipo de nota inválido.'); });
 it('modera comentário existente', async () => { const c = { update: vi.fn().mockResolvedValue(true) }; Comment.findByPk.mockResolvedValue(c); const r = await service.moderate(1, true, Comment); expect(r.message).toBe('Comentário aprovado.'); });
 it('não modera comentário inexistente', async () => { Comment.findByPk.mockResolvedValue(null); await expect(service.moderate(1, true, Comment)).rejects.toThrow('Comentário não encontrado.'); });
});
