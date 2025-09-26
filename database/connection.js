//importa dependencias
const mongoose = require("mongoose");

//conexion a la base de datos
const connection = async() =>{
    try{
        await mongoose.connect("mongodb://127.0.0.1:27017/bd-blog");
        console.log("te has conectado correctamente a la base de datos");
        
    } catch(error){
        console.log(error);
        throw new Error("no se ha podido conectar a la base de datos");
    }
}

//
module.exports = connection; 