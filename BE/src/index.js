// Importación de los modelos
const Rol = require("./models/Rol")
const Usuario = require("./models/Usuario")

Usuario.belongsTo(Rol, {
    foreignKey: "id_rol",
    targetKey: "id_rol",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
})

Rol.hasMany(Usuario, {
    foreignKey: "id_rol",
    sourceKey: "id_rol",
    onDelete: "CASCADE",
    onUpdate: "CASCADE"
})

// Exportación
module.exports = {
    Usuario,
    Rol
}
