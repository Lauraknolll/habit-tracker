//backend/src/database.js
 
import DataBase from 'better-sqlite3';

export function criarBanco(caminho = 'habitos.db')
{
    const db = new DataBase(caminho);

    db.exec(`
        CREATE TABLE IF NOT EXISTS habitos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            concluido INTEGER NOT NULL DEFAULT 0,
            criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
        )
    `);

    return db;
}