const {DataTypes,Model} = require("sequelize") // Importación de los tipos y el modelo ORM

const sequelize = require("../config/db") // Configuración de la base de datos

class Usuario extends Model{} // Crea la clase Usuario y hereda de Model, para usar el ORM

/*
    DataTypes: Tipos de datos que se van a usar en la base de datos, como INTEGER, STRING, etc.
    autoIncrement: Permite que el campo se incremente automáticamente, útil para IDs
    primaryKey: Indica que el campo es la clave primaria de la tabla
    allowNull: Indica si el campo puede ser nulo o no
    unique: Indica que el valor del campo debe ser único en la tabla

    timeStamps: Agrega automáticamente los campos createdAt y updatedAt para llevar un registro de cuándo se crean y actualizan los registros

    modelName: Nombre del modelo, que se usará para referenciarlo en el código
    tableName: Nombre que va a tener la tabla en mysql
    */

Usuario.init({
    id_usuario:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    nombre:{
        type:DataTypes.STRING(100),
        allowNull:false
    },
    email:{
        type:DataTypes.STRING(100),
        allowNull:false,
        unique:true
    },
    clave:{
        type:DataTypes.STRING(100),
        allowNull:false
    },
    id_rol:{
        type:DataTypes.INTEGER,
        allowNull:false,
    }
},{
    sequelize,
    modelName:"Usuario",
    tableName:"usuarios",
    timestamps:true
}
)

module.exports = Usuario