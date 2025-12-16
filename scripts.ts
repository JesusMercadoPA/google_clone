const input = document.querySelector("input") as HTMLInputElement;
const historialDiv = document.querySelector("#historial") as HTMLDivElement;

input.addEventListener("keydown", (event)  => 
{
   if (event.key === "Enter")
    {
       const busqueda = input.value;
       console.log("El usuario busco: ", busqueda);
       historialDiv.textContent = " Ultima busqueda: " + busqueda;
       input.value = "";
    } 
    

} 

);