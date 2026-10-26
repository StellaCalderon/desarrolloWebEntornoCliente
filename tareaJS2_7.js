<script>
    let numUsuario = prompt("Ingrese un número positivo entero: ");
    try {
     
    } catch (error) {
        alert(error.message)
    }
    numUsuario = parseInt(numUsuario);


function esNumPositivoEntero(num) {

    if (isNaN(num)) {
        throw new Error("El valor ingresado no es un número.");
    } else if (num <= 0) {
        throw new Error("El número ingresado no es positivo.");
    } else if (!Number.isInteger(num)) {
        throw new Error("El número ingresado no es un entero.");
    } else {
        return true;
    }
}



</script>