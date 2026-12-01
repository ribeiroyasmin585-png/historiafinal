const express = require('express');
const cors = require('cors');
const authRoutes = require('./src/routes/authRoutes');
const questoesRoutes = require('./src/routes/questoesRoutes');
const boavisaoRoutes = require('./src/routes/boavisaoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Rota de teste na raiz para verificar se a API está online
app.get('/', (req, res) => {
  res.json({ status: 'API rodando na Vercel!' });
});

app.use('/auth', authRoutes);
app.use('/questoes', questoesRoutes);
app.use('/boavisao', boavisaoRoutes);

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}

module.exports = app;