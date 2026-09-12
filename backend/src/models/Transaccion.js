/*Aqui se le dira a MongoDB como deben guardarse los datos asi como la: Descripcion, monto, tipo de transaccion y la fecha*/

// Se define la estructura de datos de MongoDB
const mongoose = require(mongoose);

const TransaccionSchema = new mongoose.Schema({
    desccripcion : {type: String, required: true},
    monto: {type: Number, required: true},
    tipo: {type: String, enum: ['Ingreso','Gasto'], require : true},
    fecha: {type: Date, defauld: Date.now}
});

module.exports = mongoose.model('Transaccion', TransaccionSchema);