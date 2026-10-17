// Se importa la plantilla del modelo
const Transaccion = require('../models/Transaccion');

//Para obtener todas las transacciones
const obtenerTransacciones = async (req, res) => {
    try{
        const transacciones = await Transaccion.find().sort({ fecha: -1 });
        res.status(200).json({
            exito:true,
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

//Se utiliza para crear una nueva transaccion
const crearTransaccion = async (req, res) => {
    try{
        const nuevaTransaccion = await Transaccion.create(req.body);
        res.status(201).json({
            exito: true,
            mensaje: 'Transaccion creada correctamente',
            datos: nuevaTransaccion
        });
    } catch (error) {
        res.status(400).json({
            exito: false,
            mensaje: 'Error al crear la transaccion',
            error: error.message
        });
    }
};

module.exports = {
    obtenerTransacciones,
    crearTransaccion
};