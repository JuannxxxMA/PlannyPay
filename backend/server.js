//Arranca el servidor


//Traemos la aplicacion que ya esta configurada en app.js
const app = require("./src/app.js");

//Cuando se entra a http://localhost el navegador manda una petiicon GET al servidor lo cual app.get responde
//http://localhost:3000 podemos usar esto como servidor en el navegador de mi pc para poner al servidor a funcionar es en la terminal node server.js

//Encendemos el servidor en el puerto 3000
app.listen(3000, function () {
  console.log("El servidor esta funcionando");
});
