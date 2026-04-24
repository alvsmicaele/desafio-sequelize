const Pedido = require('../models/Pedido');
const Usuario = require('../models/Usuario');
const Produto = require('../models/Produto');

// Criar pedido
exports.criar = async (req, res) => {
  const { usuario_id, produto_id, quantidade } = req.body;

  // Verificar usuário
  const usuario = await Usuario.findByPk(usuario_id);
  if (!usuario) {
    return res.status(404).json({ erro: 'Usuário não encontrado' });
  }

  // Verificar produto
  const produto = await Produto.findByPk(produto_id);
  if (!produto) {
    return res.status(404).json({ erro: 'Produto não encontrado' });
  }

  // Verificar estoque
  if (quantidade > produto.estoque) {
    return res.status(400).json({ erro: 'Estoque insuficiente' });
  }

  // Criar pedido
  const pedido = await Pedido.create({
    usuario_id,
    produto_id,
    quantidade
  });

  // Atualizar estoque
  produto.estoque -= quantidade;
  await produto.save();

  res.json(pedido);
};

// Listar pedidos
exports.listar = async (req, res) => {
  const pedidos = await Pedido.findAll({
    include: [Usuario, Produto]
  });

  res.json(pedidos);
};