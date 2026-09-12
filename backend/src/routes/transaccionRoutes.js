//Relacionamos las URLS con la funciones del controlador
const express = require('express');
const router = express.Router();
const controller = require('../controllers/transaccionController');

router.get('/', controller.obtenerTransacciones);
router.post('/', controller.crearTransaccion); 

module.exports = router;