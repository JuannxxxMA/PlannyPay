const bcrypt = require('bcryptjs');
const Usuario = require('../models/Usuario');

const registrarUsuario = async (req, res) => {
    try {
        const { usuario, contrasena } = req.body;

        if (!usuario || !contrasena) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Error en la autenticación: Debe proporcionar usuario y contraseña'
            });
        }

        const usuarioExistente = await Usuario.findOne({ usuario });
        if (usuarioExistente) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Error en la autenticación: El usuario ya se encuentra registrado'
            });
        }

        // Hashea la contraseña antes de guardarla en MongoDB
        const salt = await bcrypt.genSalt(10);
        const contrasenaHasheada = await bcrypt.hash(contrasena, salt);

        const nuevoUsuario = new Usuario({
            usuario,
            contrasena: contrasenaHasheada
        });
        await nuevoUsuario.save();

        return res.status(201).json({
            exito: true,
            mensaje: 'Registro realizado con éxito. Usuario creado satisfactoriamente'
        });
    } catch (error) {
        return res.status(500).json({
            exito: false,
            mensaje: 'Error en la autenticación: Fallo interno del servidor',
            error: error.message
        });
    }
};

const iniciarSesion = async (req, res) => {
    try {
        const { usuario, contrasena } = req.body;

        if (!usuario || !contrasena) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Error en la autenticación: Debe proporcionar usuario y contraseña'
            });
        }

        const usuarioEncontrado = await Usuario.findOne({ usuario });
        if (!usuarioEncontrado) {
            return res.status(401).json({
                exito: false,
                mensaje: 'Error en la autenticación: Credenciales incorrectas'
            });
        }

        // Compara la contraseña ingresada con el hash almacenado
        const coincide = await bcrypt.compare(contrasena, usuarioEncontrado.contrasena);
        if (!coincide) {
            return res.status(401).json({
                exito: false,
                mensaje: 'Error en la autenticación: Credenciales incorrectas'
            });
        }

        return res.status(200).json({
            exito: true,
            mensaje: 'Autenticación satisfactoria',
            usuario: usuarioEncontrado.usuario
        });
    } catch (error) {
        return res.status(500).json({
            exito: false,
            mensaje: 'Error en la autenticación: Fallo interno del servidor',
            error: error.message
        });
    }
};

module.exports = {
    registrarUsuario,
    iniciarSesion
};