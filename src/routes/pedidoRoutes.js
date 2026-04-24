const express = require('express');
const router = express.Router();

const pedidoController = require('../controllers/pedidoController');

router.post('/pedidos', pedidoController.criar);
router.get('/pedidos', pedidoController.listar);

module.exports = router;
