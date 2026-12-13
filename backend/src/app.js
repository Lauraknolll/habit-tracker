import express from 'express';
// objeto que recebe as rotas
const app = express();
// le o body e transforma em json
app.use(express.json());
// rota http raiz da api
app.get('/', (req, res) => {
  res.json({ mensagem: 'API de hábitos funcionando!' });
});

export default app;