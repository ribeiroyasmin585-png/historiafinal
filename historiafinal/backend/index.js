const express = require('express');
const cors = require('cors');
const authRoutes = require('./src/routes/authRoutes');
const questoesRoutes = require('./src/routes/questoesRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/questoes', questoesRoutes);

if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
}

module.exports = app;