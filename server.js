const express = require('express');
const cors = require('cors'); // Importante para o celular acessar
const app = express();

app.use(express.json());
app.use(cors());

// Nosso "Banco de Dados" em memória
let atendimentos = [
  { id: 1, cliente: "João Silva", data: "20/12", hora: "10:00" },
  { id: 2, cliente: "Maria Oliveira", data: "21/12", hora: "14:00" }
];

// 1. READ (Listar)
app.get('/atendimentos', (req, res) => {
  return res.json(atendimentos);
});

// 2. CREATE (Cadastrar)
app.post('/atendimentos', (req, res) => {
  const { cliente, data, hora } = req.body;
  const novoAtendimento = {
    id: atendimentos.length + 1, // ID simples (em prod, use UUID)
    cliente,
    data,
    hora
  };
  atendimentos.push(novoAtendimento);
  return res.status(201).json(novoAtendimento);
});

// 3. UPDATE (Editar)
app.put('/atendimentos/:id', (req, res) => {
  const { id } = req.params;
  const { cliente, data, hora } = req.body;
  
  const index = atendimentos.findIndex(a => a.id == id);
  
  if (index < 0) return res.status(404).json({ error: "Não encontrado" });

  atendimentos[index] = { id: Number(id), cliente, data, hora };
  return res.json(atendimentos[index]);
});

// 4. DELETE (Apagar)
app.delete('/atendimentos/:id', (req, res) => {
  const { id } = req.params;
  const index = atendimentos.findIndex(a => a.id == id);
  
  if (index < 0) return res.status(404).json({ error: "Não encontrado" });
  
  atendimentos.splice(index, 1);
  return res.status(204).send();
});

// Iniciar servidor
app.listen(3000, () => console.log('Servidor rodando na porta 3000'));