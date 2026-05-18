// importancia.js

function subirDocumento(){

    let archivo = document.getElementById("archivo").files[0];
    let mensaje = document.getElementById("mensaje");

    if(archivo){

        mensaje.innerHTML =
        "Documento cargado correctamente: " + archivo.name;

    }else{

        mensaje.innerHTML =
        "Por favor selecciona un documento.";

    }
}