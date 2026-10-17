const Usuario = require('../models/Usuario');

/*Registro de Usuario 
Recibe: usuario y contraseña
*/
const registrarUsuario = async (req, res) => {
    try{
        const{ usuario, contrasena } = req.body;
        //Validamos que se envien ambos campos 
        if (!usuario || !contrasena) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Error en la autenticación: Debe proporcionar usuario y contraseña'
            });
        }

        //Verifico si el usuario ya existe
        const usuarioExistente = await Usuario.findOne({ usuario});
        if (usuarioExistente) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Error en la autenticación: El usuario ya se encuentra registrado'
            });
        }

        //Se crea y guarda el nuevo usuario
        const nuevoUsuario = new Usuario({ usuario, contrasena});
        await nuevoUsuario.save();

        return res.status(201).json({
            exito: true,
            mensaje: 'Registro realizado con éxito. Usuario creado satisfactoriamente'
        });
    } catch (error) {
        return res.status(500).json({
            exito: false,
            mensaje: 'Error en la autenticación: Fallo interno del servidor',
            error: error.message
        });
    }
}; 

/*Inicio de Sesion - login
Recibe: usuario y contrasena
*/

const iniciarSesion = async (req, res) => {
    try{
        const{ usuario, contrasena } = req.body;

        //Se valida que se enviaron las credenciales 
        if (!usuario || !contrasena) {
            return res.status(400).json({
                exito: false,
                mensaje: 'Error en la autenticación: Debe proporcionar usuario y contraseña'
            });
        }

        //Aqui se buscara el usuario en la base de datos
        const usuarioEncontrado = await Usuario.findOne({ usuario, contrasena});

        //si no coincide el usuario o contraseña
        if (!usuarioEncontrado) {
            return res.status(401).json ({
                exito: false,
                mensaje: 'Error en la autenticación: Credenciales incorrectas'
            });
        }
        
        //Si la autenticacion es correcta
        return res.status(200).json({
            exito: true,
            mensaje: 'Autenticacion completa'
        });
    } catch (error) {
        return res.status(500).json({
            exito: false,
            mensaje: 'Error en la autenticación: Fallo interno del servidor',
            error: error.message
        });
    }

};

module.exports = {
    registrarUsuario,
    iniciarSesion
};