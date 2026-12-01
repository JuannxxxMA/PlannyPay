/*Aqui se le dira a MongoDB como deben guardarse los datos asi como la: Descripcion, monto, tipo de transaccion y la fecha*/

// Se define la estructura de datos de MongoDB
const mongoose = require("mongoose");

const transaccionSchema = new mongoose.Schema({
    usuario: {
        type: String,
        required: [true, 'El usuarioes obligatorio'],
        trim: true
    },
    concepto: {
        type: String,
        required: [true, 'El concepto es obligatorio'],
        trim: true
    }, 
    monto: {
        type: Number, 
        required: [true, 'El monto es obligatorio']
    },
    tipo: {
        type: String,
        enum: ['Ingreso', 'gasto'],
        required: [true, 'El tipo debe ser ingreso o gasto']
    },
    descripcion: {
        type: String,
        trim: true
    },
    fecha: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Transaccion', transaccionSchema);