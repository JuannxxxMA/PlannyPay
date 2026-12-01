const Transaccion = require('../models/Transaccion');

const obtenerTransacciones = async (req, res) => {
    try {
        const filtro = {};
        if (req.query.usuario) {
            filtro.usuario = req.query.usuario;
        }

        const transacciones = await Transaccion.find(filtro).sort({ fecha: -1 });
        res.status(200).json({
            exito: true,
            conteo: transacciones.length,
            datos: transacciones
        });
    } catch (error) {
        res.status(500).json({
            exito: false,
            mensaje: 'Error al obtener las transacciones',
            error: error.message
        });
    }
};

const crearTransaccion = async (req, res) => {
    try {
        const { usuario, concepto, monto, tipo, descripcion, fecha } = req.body;

        if (!usuario) {
            return res.status(400).json({
                exito: false,
                mensaje: 'El campo usuario es obligatorio para asociar la transacción'
            });
        }

        const nuevaTransaccion = await Transaccion.create({
            usuario,
            concepto,
            monto,
            tipo,
            descripcion,
            fecha
        });

        res.status(201).json({
            exito: true,
            mensaje: 'Transacción creada correctamente',
            datos: nuevaTransaccion
        });
    } catch (error) {
        res.status(400).json({
            exito: false,
            mensaje: 'Error al crear la transacción',
            error: error.message
        });
    }
};

module.exports = {
    obtenerTransacciones,
    crearTransaccion
};