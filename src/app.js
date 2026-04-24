const express = require('express');
const app = express();

require('dotenv').config();

const sequelize = require('./config/database');
const usuarioRoutes = require('./routes/usuarioRoutes');

app.use(express.json());

// ESSA LINHA É A MAIS IMPORTANTE
app.use(usuarioRoutes);

sequelize.sync().then(() => {
  app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`);
  });
});
const produtoRoutes = require('./routes/produtoRoutes');

app.use(produtoRoutes);
const pedidoRoutes = require('./routes/pedidoRoutes');

app.use(pedidoRoutes);
