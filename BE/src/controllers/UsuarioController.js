const {Usuario} = require("../index") // Conectamos al modelo


// Crear Usuarios
// El async es IMPORTANTE sin esto la petición no se ejecuta de manera correcta
// Necesitamos usar los params req y res para poder enviar y recibir la respuesta de la petición
const crearUsuario = async (req,res)=>{
    try {
        const {nombre,email,clave} = req.body // Obtenemos los datos del cuerpo de la petición
         
        // Hacemos el insert en la base de datos, en la tabla usuario
        // El await es IMPORTANTE, sin esto la petición no se ejecuta de manera correcta
        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            clave
        })
        // Damos el msj de retroalimentación de que se creó el usuario
        res.status(201).json(nuevoUsuario)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

// Obtener Usuarios
const obtenerUsuarios = async (req,res)=>{
    try {
        // Obtenemos todos los usuarios de la base de datos, de la tabla usuario
        const usuarios = await Usuario.findAll()
        // Damos el msj de retroalimentación de que se obtuvieron los usuarios
        res.status(200).json(usuarios)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

// Eliminar Usuarios
const eliminarUsuario = async (req,res)=>{
    try {
        const {id_usuario} = req.params

        const usuarioEncontrado = await Usuario.findByPk(id_usuario)

        if(!usuarioEncontrado){
            return res.status(404).json({message: "Usuario no encontrado"})
        }
        await usuarioEncontrado.destroy()
        res.status(200).json({message: "Usuario eliminado"})
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

// Editar Usuario
const editarUsuario = async (req,res)=>{
    try {
        const {id_usuario} = req.params // Obtenemos el id del usuario al que se va a editar
        const {nombre,email,clave} = req.body // Obtenemos los datos que se van a modificar

        const usuarioEncontrado = await Usuario.findByPk(id_usuario) // Buscamos el usuario por su id

        // Si no se encuentra el usuario, se devuelve un mensaje de error
        if(!usuarioEncontrado){
            return res.status(404).json({message: "Usuario no encontrado"})
        }

        // Actualizamos al usuario encontrado
        await usuarioEncontrado.update({
            nombre,
            email,
            clave
        })
        res.status(200).json(usuarioEncontrado)
    } catch (error) {
        res.status(500).json({message: error.message})
    }
}

module.exports = {
    crearUsuario,
    obtenerUsuarios,
    eliminarUsuario,
    editarUsuario
}