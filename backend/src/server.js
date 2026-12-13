// backend/src/server.js

import app from './app.js';

// porta da rede
const PORT = 3000;

// fica escutando
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});