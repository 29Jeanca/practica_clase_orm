const express = require('express');

const router = express.Router();

const {
    crearUsuario,
    obtenerUsuarios,
    eliminarUsuario,
    editarUsuario
} = require("../controllers/UsuarioController")

router.post("/crear",crearUsuario)
router.get("/obtener",obtenerUsuarios)
router.delete("/eliminar/:id_usuario",eliminarUsuario)
router.patch("/editar/:id_usuario",editarUsuario)


module.exports = router