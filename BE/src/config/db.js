const {Sequelize} = require('sequelize'); // Importación de sequelize (ORM)

const config = require("./config")  // Importación de la configuración de la BD


/*
 Tomamos todo lo del archivo de configuración 
    y por medio de sequelize creamos la instacia para que se conecte a la base de datos
*/
const sequelize = new Sequelize(
    config.db.name,
    config.db.user,
    config.db.password,
    {
        host: config.db.host,
        dialect: config.db.dialect
    }
)
module.exports = sequelize