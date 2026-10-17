const express = require('express');
const router = express.Router();
const { registrarUsuario, iniciarSesion } = require('../controllers/authController');

//Una ruta para registrar usuario (POST /api/auth/registrer)
router.post('/register', registrarUsuario);

//Ruta para inicar sesion POST / api/auth/registrer)
router.post('/login', iniciarSesion);

module.exports = router;