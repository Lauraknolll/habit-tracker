// backend/tests/app.test.js
import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../src/app.js';

describe('GET /', () => {
  it('responde com status 200 e a mensagem da API', async () => {
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toBe('API de hábitos funcionando!');
  });
});