alert("Bienvenido a mi pagina web");

// resultado
var resultado = confirm("Estas seguro de que quieres continuar?");

//opcion de continuar
if (resultado === true){
    alert("Has aceptado continuar");
 

    var nombre = prompt("Dime tu nombre");
    

    //variable para el nombre
 alert("Bienvenido a mi pagina web"+ " " + nombre);


}else {
    alert("Has cancelado la operacion" );
    

};


