// backend/tests/app.test.js
import request from 'supertest';
import { describe, it, expect } from 'vitest';
import { criarApp } from '../src/app.js';
import { criarBanco } from '../src/database.js';

describe('GET /', () => {
  it('responde com status 200 e a mensagem da API', async () => {
    const db = criarBanco(':memory:');
    const app = criarApp(db) 
    
    const res = await request(app).get('/');

    expect(res.status).toBe(200);
    expect(res.body.mensagem).toBe('API de hábitos funcionando!');
  });
});