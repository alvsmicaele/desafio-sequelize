const Produto = require('../models/Produto');

// Criar
exports.criar = async (req, res) => {
  const { nome, preco, estoque } = req.body;

  const produto = await Produto.create({
    nome,
    preco,
    estoque
  });

  res.json(produto);
};

// Listar
exports.listar = async (req, res) => {
  const produtos = await Produto.findAll();
  res.json(produtos);
};

// Buscar por ID
exports.buscarPorId = async (req, res) => {
  const produto = await Produto.findByPk(req.params.id);
  res.json(produto);
};

// Atualizar
exports.atualizar = async (req, res) => {
  const { nome, preco, estoque } = req.body;

  await Produto.update(
    { nome, preco, estoque },
    { where: { id: req.params.id } }
  );

  res.json({ mensagem: 'Produto atualizado' });
};

// Deletar
exports.deletar = async (req, res) => {
  await Produto.destroy({
    where: { id: req.params.id }
  });

  res.json({ mensagem: 'Produto deletado' });
};