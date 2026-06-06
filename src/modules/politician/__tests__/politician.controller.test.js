import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
vi.mock('../politician.service.js', () => ({ create: vi.fn(), list: vi.fn(), update: vi.fn(), remove: vi.fn() }));
vi.mock('../../../middlewares/auth.middleware.js', () => ({ requireAdmin: (req,res,next)=>next() }));
import * as service from '../politician.service.js';
import router from '../politician.routes.js';
const app = express(); app.use(express.json()); app.use('/api/politicians', router);
describe('Politician Controller/Routes', () => {
 it('GET / lista políticos', async () => { service.list.mockResolvedValueOnce([{ id:1 }]); const res = await request(app).get('/api/politicians'); expect(res.status).toBe(200); expect(res.body.length).toBe(1); });
 it('POST / cria político', async () => { service.create.mockResolvedValueOnce({ politician:{ id:1 }}); const res = await request(app).post('/api/politicians').send({}); expect(res.status).toBe(201); });
 it('POST / trata erro', async () => { service.create.mockRejectedValueOnce({ message:'erro', statusCode:400 }); const res = await request(app).post('/api/politicians').send({}); expect(res.status).toBe(400); });
 it('PUT /:id atualiza político', async () => { service.update.mockResolvedValueOnce({ politician:{ id:1 }}); const res = await request(app).put('/api/politicians/1').send({}); expect(res.status).toBe(200); });
 it('DELETE /:id remove político', async () => { service.remove.mockResolvedValueOnce({ message:'ok' }); const res = await request(app).delete('/api/politicians/1'); expect(res.status).toBe(200); });
});
