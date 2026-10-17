//Llamamos a la libreria de mongoose para la conexion de MongoDB
const mongoose = require("mongoose");

const conectarBD = async () => {
    try {
        //Conexion se realiza dentro del bloque try
        const conexion = await mongoose.connect(process.env.MONGODB_URI); 
        console.log(`Conexion exitosa a MongoDB Atlas: ${conexion.connection.host}`);
    } catch (error) {
        console.error(`Error de conexion a la base de datos: ${error.message}`);
        process.exit(1); //Aqui se detiene la app si falla la conexion
    }
};
//exportamos la función para que server.js pueda usarla 
module.exports = conectarBD;
