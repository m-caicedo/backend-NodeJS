//importar dependencias
const express = require("express");
const cors = require("cors");

//concetar base de datos
const connection = require("./database/connection");
connection();

//crear servidor de node
const app = express();
const port = 3907;

//configuracion del cors
app.use(cors());

//convertir los datos del body a objetos json
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

app.get("/prueba", (req, res) =>{
    return res.status(200).send({
        "titulo": "Backend",
        "descripcion": "Creacion de servidor de node",
    });
});

app.listen(port, ()=>{
    console.log("servidor de node escuchando en el puerto" + port);
});
