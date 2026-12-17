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

// testa inserção do hábito
describe('POST /habitos', () => {
    let db;
    let app;
    
    beforeEach(() => {
        db = criarBanco(':memory:');
        app = criarApp(db);
    });

    it('cria um habito com nome válido', async() => {
        const res = await request(app)
            .post('/habitos')
            .send({ nome: 'Beber água'});

        expect(res.status).toBe(201);
        expect(res.body.nome).toBe('Beber água');
        expect(res.body.concluido).toBe(false);
        expect(res.body.criado_em).toBeTruthy();
    });

    it('salva o hábito no banco', async () => {
        const res = await request(app)
            .post('/habitos')
            .send({ nome: 'Ler 10 páginas' });

        const linhas = db.prepare('SELECT * FROM habitos').all();

        expect(linhas).toHaveLength(1);
        expect(linhas[0].nome).toBe('Ler 10 páginas');
    });

    it('remove espaços extras do nome', async() => {
        const res = await request(app)
            .post('/habitos')
            .send({ nome: ' Beber água '});

        expect(res.status).toBe(201);
        expect(res.body.nome).toBe('Beber água');
    });

    it('insere um habito sem nome', async() => {
        const res = await request(app)
            .post('/habitos')
            .send({ nome: ''});

        expect(res.status).toBe(400);
        expect(res.body.erro).toBeTruthy();
    });

    it('insere um habito só com espaços no nome', async() => {
        const res = await request(app)
            .post('/habitos')
            .send({ nome: '    '});

        expect(res.status).toBe(400);
        expect(res.body.erro).toBeTruthy();
    });

    it('cria um hábito e não envia o nome', async() => {
        const res = await request(app)
            .post('/habitos')
            .send({});

        expect(res.status).toBe(400);
        expect(res.body.erro).toBeTruthy();
    });

    it('não salva nada no banco quando há erro', async () => {
        await request(app).post('/habitos').send({ nome: '' });

        const linhas = db.prepare('SELECT * FROM habitos').all();

        expect(linhas).toHaveLength(0);
    });
});

// testa mudança de nome
describe('PUT /habitos/:id', () =>  {
    let db;
    let app;
    
    beforeEach(() => {
        db = criarBanco(':memory:');
        app = criarApp(db);
        db.prepare('INSERT INTO habitos (nome) VALUES (?)').run('Beber água');
        db.prepare('INSERT INTO habitos (nome) VALUES (?)').run('Meditar');
    });

    it('atualiza para um nome válido', async() => {
        const res = await request(app)
            .put('/habitos/1')
            .send({ nome: 'Ler 10 páginas'});

        expect(res.status).toBe(200);
        expect(res.body.id).toBe(1);
        expect(res.body.nome).toBe('Ler 10 páginas');
    });

    it('salva a alteração no banco', async () => {
        await request(app)
            .put('/habitos/1')
            .send({ nome: 'Beber 2 litros' });

        const linha = db.prepare('SELECT * FROM habitos WHERE id = 1').get();

        expect(linha.nome).toBe('Beber 2 litros');
    });

    it('não altera os outros hábitos', async () => {
        await request(app)
            .put('/habitos/1')
            .send({ nome: 'Beber 2 litros' });

        const outro = db.prepare('SELECT * FROM habitos WHERE id = 2').get();

        expect(outro.nome).toBe('Meditar');
    });

    it('não altera o campo concluido', async () => {
        db.prepare('UPDATE habitos SET concluido = 1 WHERE id = 1').run();

        const res = await request(app)
            .put('/habitos/1')
            .send({ nome: 'Beber 2 litros' });

        expect(res.body.concluido).toBe(true);
    });

    it('não atualiza pra um nome vazio', async() => {
        const res = await request(app)
            .put('/habitos/1')
            .send({ nome: ''});

        expect(res.status).toBe(400);
    });

    it('não atualiza para id inválido', async() => {
        const res = await request(app)
            .put('/habitos/444')
            .send({ nome: 'Ler 10 páginas'});

        expect(res.status).toBe(404);
    });

    it('não atualiza para nome não enviado', async () => {
        const res = await request(app)
            .put('/habitos/1')
            .send({});

        expect(res.status).toBe(400);
    });
});

// testa a deleção de um hábito
describe('DELETE /habitos/:id', () => {
    let db;
    let app;
    
    beforeEach(() => {
        db = criarBanco(':memory:');
        app = criarApp(db);
        db.prepare('INSERT INTO habitos (nome) VALUES (?)').run('Beber água');
        db.prepare('INSERT INTO habitos (nome) VALUES (?)').run('Meditar');
    });

    it('deleta um habito com id válido', async() => {
        const res = await request(app)
            .delete('/habitos/1')

        expect(res.status).toBe(204);
    });

    it('o habito não está mais no banco', async () => {
        const res = await request(app)
            .delete('/habitos/1')

        const linhas = db.prepare('SELECT * FROM habitos').all();

        expect(res.status).toBe(204);
        expect(linhas).toHaveLength(1);
        expect(linhas[0].id).toBe(2);
        expect(linhas[0].nome).toBe('Meditar');
    });

    it('não exclui quando o id é inválido', async () => {
        const res = await request(app)
            .delete('/habitos/a')

        expect(res.status).toBe(400);
    });

    it('não exclui quando o habito não existe', async () => {
        const res = await request(app)
            .delete('/habitos/999')

        expect(res.status).toBe(404);
    });

});