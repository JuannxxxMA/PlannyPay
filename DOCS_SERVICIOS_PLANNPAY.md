# GA7-220501096-AA5-EV03. Diseño y desarrollo de servicios web – proyecto

**Aprendiz:** Juan José Cuaran Macías  
**Ficha:** 3186617  
**Proyecto:** PlannyPay  
**Fecha:** 30 de noviembre de 2026  

---

## 1. Arquitectura General del Servicio Web
El servicio web de **PlannyPay** está construido con **Node.js**, **Express** y **MongoDB** mediante **Mongoose**, siguiendo una separación por capas:
* **Configuración y arranque (`server.js`, `src/config/database.js`, `src/app.js`):** Carga variables de entorno (`dotenv`), conecta a MongoDB Atlas antes de iniciar el servidor HTTP, habilita `cors` y `express.json()`, y monta las rutas principales.
* **Modelos (`src/models/Usuario.js`, `src/models/Transaccion.js`):** Definen los esquemas y validaciones de datos en MongoDB.
* **Controladores (`src/controllers/authController.js`, `src/controllers/transaccionController.js`):** Contienen la lógica de negocio para autenticación y gestión de transacciones.
* **Rutas (`src/routes/authRoutes.js`, `src/routes/transaccionRoutes.js`):** Exponen los endpoints HTTP y conectan cada petición con su respectivo controlador.

---

## 2. Especificación de Endpoints

### 2.1. Verificación de Servicio
* **Método y ruta:** `GET /`
* **Descripción:** Confirma que la API REST de PlannyPay se encuentra en ejecución.
* **Respuesta esperada (`200 OK`):** Texto de confirmación `"API REST de PlannyPay funcionando correctamente."`.

### 2.2. Registro de Usuario
* **Método y ruta:** `POST /api/auth/register`
* **Cuerpo de entrada (JSON):**
  ```json
  {
    "usuario": "juan@correo.com",
    "contrasena": "TuClave123"
  }Pero 