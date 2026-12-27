
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Arquivos do site na raiz do repositório
app.use(express.static(__dirname));

app.get('/api/status', (_req, res) => {
  res.json({
    name: 'JARVIS 2.0',
    status: 'online',
    timestamp: new Date().toISOString()
  });
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`JARVIS 2.0 disponível na porta ${PORT}`);
});
