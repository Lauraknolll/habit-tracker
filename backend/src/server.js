// backend/src/server.js
import express from 'express';
// objeto que recebe as rotas
const app = express();
// porta da rede
const PORT = 3000;
// le o body e transforma em json
app.use(express.json());
// rota http raiz da api
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de hábitos funcionando!' });
});
// fica escutando
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});