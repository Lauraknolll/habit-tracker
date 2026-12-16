# Habit Tracker
Site para cadastrar e acompanhar hábitos diários.

## Funcionalidades planejadas
- Criar, listar, editar e excluir hábitos
- Marcar hábito como concluído

## Tecnologias
JavaScript

## Como rodar o backend

Pré-requisito: Node.js 18.11 ou superior.

```bash
cd backend
npm install
npm run dev
```

O servidor sobe em http://localhost:3000.

### Rodando os testes

```bash
cd backend
npm test
```
## API

### GET /habitos
Lista todos os hábitos cadastrados. 

Resposta (200):

​```json
[
  { "id": 1, "nome": "Beber água", "concluido": false, "criado_em": "2026-12-14 10:00:00" }
]
​```

### POST /habitos
Cria um novo hábito. 

Corpo da requisição:

​```json
{ "nome": "Beber água" }
​```

Resposta (201):

​```json
{ "id": 1, "nome": "Beber água", "concluido": false, "criado_em": "2026-12-16 10:00:00" }
​```

Erro (400), quando o nome é vazio ou ausente:

​```json
{ "erro": "O nome do hábito é obrigatório." }
​```