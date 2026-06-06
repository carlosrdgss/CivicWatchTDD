import { describe, it, expect } from 'vitest';
import { fetchPublicActivities } from '../civicApi.service.js';

// Usamos um fakeFetch injetado em vez do nock, porque o nock intercepta o
// módulo http nativo do Node e não o fetch global do Node 18+.
const baseUrl = 'https://dados-publicos.exemplo/api';

const makeFetch = (status, body) => async () => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
});

describe('Civic API Service - API externa mockada', () => {
  it('consulta atividades públicas de um político', async () => {
    const fakeFetch = makeFetch(200, { activities: [{ id: 1, type: 'voto' }] });
    const r = await fetchPublicActivities(1, fakeFetch, baseUrl);
    expect(r[0].type).toBe('voto');
  });

  it('retorna lista vazia se API não trouxer activities', async () => {
    const fakeFetch = makeFetch(200, {});
    const r = await fetchPublicActivities(2, fakeFetch, baseUrl);
    expect(r).toEqual([]);
  });

  it('rejeita sem ID', async () => {
    await expect(fetchPublicActivities(null, fetch, baseUrl))
      .rejects.toThrow('ID do político é obrigatório.');
  });

  it('trata falha 404 da API pública', async () => {
    const fakeFetch = makeFetch(404, {});
    await expect(fetchPublicActivities(404, fakeFetch, baseUrl))
      .rejects.toThrow('Falha ao consultar API pública.');
  });

  it('aceita fetch injetado para isolamento', async () => {
    const fakeFetch = async () => ({ ok: true, json: async () => ({ activities: [{ id: 7 }] }) });
    const r = await fetchPublicActivities(7, fakeFetch, baseUrl);
    expect(r[0].id).toBe(7);
  });
});
