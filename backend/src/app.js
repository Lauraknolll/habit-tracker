import express from 'express';

// para devolver true e false invés de 0 e 1 no concluído
function formatarHabito(linha) {
  return {
    id: linha.id,
    nome: linha.nome,
    concluido: linha.concluido === 1,
    criado_em: linha.criado_em,
  };
}

export function criarApp(db) {
  // objeto que recebe as rotas
  const app = express();
  // le o body e transforma em json
  app.use(express.json());
  // rota http raiz da api
  app.get('/', (req, res) => {
    res.json({ mensagem: 'API de hábitos funcionando!' });
  });

  //rota http para listar os habitos cadastrados
  app.get('/habitos', (req, res) => { 
    const linhas = db.prepare('SELECT * FROM habitos ORDER BY id ASC').all();
    res.status(200).json(linhas.map(formatarHabito));
  });

  //rota http para criar um habito
  app.post('/habitos', (req, res) => {
    const nome = req.body?.nome?.trim();

    if(!nome) {
      return res.status(400).json({ erro: 'O campo nome é obrigatório.'});
    }

    const info = db.prepare('INSERT INTO habitos (nome) VALUES (?)').run(nome);
    const criado = db.prepare('SELECT * FROM habitos WHERE id = ?').get(info.lastInsertRowid);

    return res.status(201).json(formatarHabito(criado));
  });

  //rota http para editar um habito
  app.put('/habitos/:id', (req, res) => {
    const  id  = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
      return res.status(400).json({ erro: 'Id inválido'});
    }

    const nome_novo = req.body?.nome?.trim();

    if(!nome_novo) {
      return res.status(400).json({ erro: 'O campo nome é obrigatório.'});
    }

    const habito = db.prepare('SELECT * FROM habitos WHERE id = ?').get(id);
    
    if(!habito) {
      return res.status(404).json({ erro: 'Hábito não encontrado'});
    }

    db.prepare('UPDATE habitos SET nome = ? WHERE id = ?').run(nome_novo, id);
    const atualizado = db.prepare('SELECT * FROM habitos WHERE id = ?').get(id);
  
    res.status(200).json(formatarHabito(atualizado));
  }); 

  app.delete('/habitos/:id', (req, res) => {
    const  id  = Number(req.params.id);

    if(!Number.isInteger(id) || id <= 0){
      return res.status(400).json({ erro: 'Id inválido'});
    }

    const habito = db.prepare('SELECT * FROM habitos WHERE id = ?').get(id);
    
    if(!habito) {
      return res.status(404).json({ erro: 'Hábito não encontrado'});
    }

    db.prepare('DELETE FROM habitos WHERE id = ?').run(id);

    res.status(204).send();
  });

return app;
};