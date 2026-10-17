const mongoose = require('mongoose');

//Este sera un esquema para el registro y getion de usuarios
const usuarioSchema = new mongoose.Schema({
    usuario: {
        type: String,
        require: [true, 'El nombre de usuario es obligatorio'],
        unique: true,
        trim: true
    }, 
    contrasena: {
        type: String,
        required: [true, 'La contraseña es obligatoria']
    }
}, {
    timestamps: true    
});

module.exports = mongoose.model('Usuario', usuarioSchema);