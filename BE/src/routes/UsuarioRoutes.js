const express = require('express'); // Usamos el servidor de express

const router = express.Router(); // Usamos las rutas del servidor de express


/*
    Importamos las funciones del controlador de usuario, para usarlas en las rutas
*/
const {
    crearUsuario,
    obtenerUsuarios,
    eliminarUsuario,
    editarUsuario
} = require("../controllers/UsuarioController")


// Creamos las rutas para cada función del controlador de usuario, para que el servidor acceda a ellas
router.post("/crear",crearUsuario)
router.get("/obtener",obtenerUsuarios)
router.delete("/eliminar/:id_usuario",eliminarUsuario)
router.patch("/editar/:id_usuario",editarUsuario)


module.exports = router