// backend/src/server.js

import { criarApp } from './app.js';
import { criarBanco } from './database.js';

// porta da rede
const PORT = 3000;

const db = criarBanco('habitos.db');
const app = criarApp(db);

// fica escutando
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});