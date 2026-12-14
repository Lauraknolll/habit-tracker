// backend/tests/database.test.js
import { describe, it, expect } from "vitest";
import { criarBanco } from "../src/database";

describe('criarBanco', () => {
    it('cria a tabela habitos', () => {
        const db = criarBanco(':memory:');

        const tabela = db
            .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'habitos'")
            .get();
        
        expect(tabela).toBeDefined();
    });

    it('insere um hábito com valores padrão', () => {
        const db = criarBanco(':memory:');

        db.prepare('INSERT INTO habitos (nome) VALUES (?)').run('Beber água');
        const habito = db.prepare('SELECT * FROM habitos WHERE id = 1').get();

        expect(habito.nome).toBe('Beber água');
        expect(habito.concluido).toBe(0);
        expect(habito.criado_em).toBeTruthy();
    });

    it('não permite hábito sem nome', () => {
        const db = criarBanco(':memory:');

        expect(() => {
            db.prepare('INSERT INTO habitos (nome) VALUES (NULL)').run();
        }).toThrow();
    });
});