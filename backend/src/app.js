//Configura Express

//Llamamos a express osea que quiero usar una libreria en mi proyecto
const express = require ("express");
const cors = require(`cors`);
const path = require("path");
const transaccionesRoutes = require(`./routes/transaccionRoutes`);
const authRoutes = require('./routes/authRoutes');

//Creamos una variable que se llama app y le asignamos express, es como decir "Crea una app usando express": express() crea la app, const app: guarda la app
const app = express();

//Middleware obligatorio para que la app entienda y procese datos de formato JSON envaidos en las peticiiones
app.use(cors());
app.use(express.json());

const rutaFrontend = path.join(__dirname, "../../frontend");
app.use(express.static(rutaFrontend));

//Montaje de rutas para que Express reconozca las peticiones
app.use('/api/transacciones', transaccionesRoutes);
app.use('/api/auth', authRoutes); //Aqui se habilita el auth

//Ruta de prueba inicio
app.get("/api/status", (req, res) => {
  res.send(`API REST de PlannyPay funcionando correctamente.`);
});


//ruta donde anre la interfaz de plannypay
app.get("/", (req, res) => {
  res.sendFile(path.join(rutaFrontend, "src/views/index.html"), (err) => {
    if (err) {
      console.error("Error al enviar index.html:", err);
      res.status(err.status || 500).send("Error cargando index.html");
    }
  });
});
//Aqui otros archivos puede usar esta app, por eso la exportamos, para que otros archivos puedan usarla
module.exports = app;

/*
//Importamos el archivo de rutas para gestionar los movimientos financieros JSON enviados en las repeticiones
const transaccionRoutes = require("./routes/transaccionRoutes");
//Le decimos a express que use esta ruta
app.use("/api/transacciones", transaccionRoutes);

//Que son req y res: req lo que pide el usuario, res la respuesta que manda al servidor
//app: Mi aplicacion Express, .get: pedir informacion(Por ejemplo entrar a una pagina o ver datos) function: lo que pasara cuando alguien entre alli
//app.get(`/`, ...) cuando alguien entre a `/`
// function (req, res ) ejecuta esta function, res.send(..) Envia esta respuesta
app.get("/", function (req, res) {
  res.send("Bienvenido a PlannyPay!!");
});
*/
