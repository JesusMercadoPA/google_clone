var input = document.querySelector("input");
var historialDiv = document.querySelector("#historial");
input.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        var busqueda = input.value;
        console.log("El usuario busco: ", busqueda);
        historialDiv.textContent = " Ultima busqueda: " + busqueda;
        input.value = "";
    }
});
