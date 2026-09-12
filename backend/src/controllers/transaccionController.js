// Se importa la plantilla del modelo
const Transaccion = require('../models/Transaccion');

//Funcion 1: Consultar (GET)
exports.obtenerTransacciones = async (req, res) => {
    try{
        const datos = await Transaccion.find();
        res.tatus(200).json({ok: true, data: datos});
    } catch (error) {
        res.status(500).json({ok: false, error: error.message});
    }
};

//Funcion 2: Crear(POST)
exports.crearTransaccion = async (req, res) => {
    try{
        const nuevaTransaccion = new Transaccion(req.body);
        await nuevaTransaccion.save();
        res.status(201).json({ok: true, data: nuevaTransaccion});
    } catch (error) {
        res.status(400).json({ok: false, error: error.mesagge});
    }
};