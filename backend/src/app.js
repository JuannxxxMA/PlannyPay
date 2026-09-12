//Configura Express

//Llamamos a express osea que quiero usar una libreria en mi proyecto
const express = require ("express");

//Creamos una variable que se llama app y le asignamos express, es como decir "Crea una app usando express": express() crea la app, const app: guarda la app
const app = express();

//Middleware obligatorio para que la app entienda y procese datos de formato JSON envaidos en las peticiiones
app.use(express.json());

//Importamos el archivo de rutas para gestionar los movimientos financieros JSON enviados en las repeticiones
const transaccionesRoutes = require("./routes/transaccionesRoutes");

//Que son req y res: req lo que pide el usuario, res la respuesta que manda al servidor
//app: Mi aplicacion Express, .get: pedir informacion(Por ejemplo entrar a una pagina o ver datos) function: lo que pasara cuando alguien entre alli
//app.get(`/`, ...) cuando alguien entre a `/`
// function (req, res ) ejecuta esta function, res.send(..) Envia esta respuesta
app.get("/", function (req, res) {
  res.send("Bienvenido a PlannyPay!!");
});

//Aqui otros archivos puede usar esta app, por eso la exportamos, para que otros archivos puedan usarla
module.exports = app;