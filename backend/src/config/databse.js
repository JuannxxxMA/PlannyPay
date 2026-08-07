//Llamamos a la libreria de mongoose para la conexion de MongoDB
const mongoose = require("mongoose");

async function connectDB() {

    await mongoose.connect(process.env.MONGODB_URI);

    try {
    //codigo que funcione
    console.log("Se conecto con exito a MongoDB");
} catch (error) {
    //manejo de error
    console.log("Error de conexión", error); 
}

}

//exportamos la función para que server.js pueda usarla 
module.exports = connectDB;

