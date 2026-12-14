// backend/tests/habitos.test.js
import request from 'supertest';
import { describe, it, expect, beforeEach } from 'vitest';
import { criarApp } from '../src/app.js';
import { criarBanco } from '../src/database.js';

// testa listagem dos hábitos
describe('GET /habitos', () => {
    let db;
    let app;
    
    beforeEach(() => {
        db = criarBanco(':memory:');
        app = criarApp(db);
    });

    it('retorna lista vazia quando não há habitos', async() => {
        const res = await request(app).get('/habitos');

        expect(res.status).toBe(200);
        expect(res.body).toEqual([]);
    });

    it('retorna a lista dos habitos cadastrados', async() => {
        db.prepare('INSERT INTO habitos (nome) VALUES (?)').run('Beber água');
        db.prepare('INSERT INTO habitos (nome, concluido) VALUES (?, 1)').run('Ler 10 páginas');
        
        const res = await request(app).get('/habitos');

        expect(res.status).toBe(200);
        expect(res.body).toHaveLength(2);
        expect(res.body[0].nome).toBe('Beber água');
        expect(res.body[0].concluido).toBe(false);
        expect(res.body[1].nome).toBe('Ler 10 páginas');
        expect(res.body[1].concluido).toBe(true);
    });
});