import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import express from 'express';
import session from 'express-session';
vi.mock('../auth.service.js', () => ({
  register: vi.fn(), login: vi.fn()
}));
import * as service from '../auth.service.js';
import router from '../auth.routes.js';
const app = express(); app.use(express.json()); app.use(session({ secret:'t', resave:false, saveUninitialized:true })); app.use('/api/auth', router);
describe('Auth Controller/Routes', () => {
 it('POST /register retorna 201', async () => { service.register.mockResolvedValueOnce({ message:'ok', user:{ id:1 } }); const res = await request(app).post('/api/auth/register').send({}); expect(res.status).toBe(201); });
 it('POST /register retorna erro de validação', async () => { service.register.mockRejectedValueOnce({ message:'erro', statusCode:400 }); const res = await request(app).post('/api/auth/register').send({}); expect(res.status).toBe(400); });
 it('POST /login retorna 200', async () => { service.login.mockResolvedValueOnce({ message:'ok', user:{ id:1, role:'user' } }); const res = await request(app).post('/api/auth/login').send({}); expect(res.status).toBe(200); });
 it('POST /login retorna 401', async () => { service.login.mockRejectedValueOnce({ message:'Credenciais inválidas.', statusCode:401 }); const res = await request(app).post('/api/auth/login').send({}); expect(res.status).toBe(401); });
 it('POST /logout retorna 200', async () => { const res = await request(app).post('/api/auth/logout'); expect(res.status).toBe(200); });
});
