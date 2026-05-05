const {DataTypes,Model} = require("sequelize")
const sequelize = require("../config/db")

class Rol extends Model{}


Rol.init({
    id_rol:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    nombre:{
        type:DataTypes.STRING(100),
        allowNull:false,
        unique:true
    }
},{
    sequelize,
    modelName:"Rol",
    tableName:"roles",
    timestamps:true
}
)

module.exports = Rol
