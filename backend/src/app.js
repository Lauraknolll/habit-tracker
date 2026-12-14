import express from 'express';

export function criarApp(db) {
  // objeto que recebe as rotas
  const app = express();
  // le o body e transforma em json
  app.use(express.json());
  // rota http raiz da api
  app.get('/', (req, res) => {
    res.json({ mensagem: 'API de hábitos funcionando!' });
  });

  return app;
}