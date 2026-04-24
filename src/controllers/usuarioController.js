const Usuario = require('../models/Usuario');

exports.criar = async (req, res) => {
     console.log(req.body);
  const { nome, email, senha } = req.body;

  const usuario = await Usuario.create({
    nome,
    email,
    senha
  });

  res.json(usuario);
};

exports.listar = async (req, res) => {
  const usuarios = await Usuario.findAll();
  res.json(usuarios);
};

exports.buscarPorId = async (req, res) => {
  const usuario = await Usuario.findByPk(req.params.id);
  res.json(usuario);
};

exports.atualizar = async (req, res) => {
  const { nome, email, senha } = req.body;

  await Usuario.update(
    { nome, email, senha },
    { where: { id: req.params.id } }
  );

  res.json({ mensagem: 'Atualizado com sucesso' });
};

exports.deletar = async (req, res) => {
  await Usuario.destroy({
    where: { id: req.params.id }
  });

  res.json({ mensagem: 'Deletado com sucesso' });
};

