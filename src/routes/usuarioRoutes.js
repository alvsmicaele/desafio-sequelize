const express = require('express');
const router = express.Router();

const usuarioController = require('../controllers/usuarioController');

router.post('/usuarios', usuarioController.criar);
router.get('/usuarios', usuarioController.listar);

module.exports = router;

// Buscar por ID
router.get('/usuarios/:id', usuarioController.buscarPorId);

// Atualizar
router.put('/usuarios/:id', usuarioController.atualizar);

// Deletar
router.delete('/usuarios/:id', usuarioController.deletar);

module.exports = router;


