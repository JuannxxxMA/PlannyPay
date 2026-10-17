//Arranca el servidor
//cargamos las variables de entorno del archivo .env
require("dotenv").config();

//Traemos la aplicacion que ya esta configurada en app.js
const app = require("./src/app.js");

//Se trae la funcion de conexion a mongoDb
const conectarBD = require("./src/config/database.js");

//Aqui se define el puerto desde el .env  tambien se puede usar el localhost3000 por defecto
const PORT = process.env.PORT || 3000;
//Cuando se entra a http://localhost el navegador manda una petiicon GET al servidor lo cual app.get responde
//http://localhost:3000 podemos usar esto como servidor en el navegador de mi pc para poner al servidor a funcionar es en la terminal node server.js


//Funcion para arrancar toda la aplicacion 
async function startServer() {
  //Se conecta la base de datos 
  await conectarBD();

//Encendemos el servidor Express
app.listen(PORT, function () {
  console.log(`El servidor esta funcionando en http://localhost:${PORT}`);
});
}

//Se ejecuta el arranque
startServer();