// Funciones que retornan Promesas
const realizarOperacion = (a, b, tipo) => {
    /* Promesas que estamos armando para tu calculadora,
     el return new es la pieza que "fabrica" y entrega el objeto que manejará el asincronismo*/
    return new Promise((resolve, reject) => {
        // Validación: ¿Son números válidos?
        //isNaN() devuelve un valor booleano: true (si no es número) o false (si sí es un número válido)
        if (isNaN(a) || isNaN(b) || a === "" || b === "") {
            //boton de emergencia por si algo sale mal el se dispara
            reject("Error: Ambos valores deben ser numéricos.");
            return;
        }
        //parseFloat para hacer operaciones 
        const n1 = parseFloat(a);
        const n2 = parseFloat(b);

        switch (tipo) {
            case 'sumar':
                resolve(n1 + n2);
                break;
            case 'restar':
                resolve(n1 - n2);
                break;
            case 'multiplicar':
                resolve(n1 * n2);
                break;
            case 'dividir':
                if (n2 === 0) {
                    reject("Error: No se puede dividir por cero.");
                } else {
                    resolve(n1 / n2);
                }
                break;
            //otros casos 
            default:
                //El reject es el "botón de emergencia" dentro de una Promesa si algo sale mal 
                reject("Operación no válida.");
        }
    });
};

// Función principal que se activa con los botones
function ejecutar(operacion) {
    const val1 = document.getElementById("num1").value;
    const val2 = document.getElementById("num2").value;
    const pantalla = document.getElementById("resultado-texto");

    // Consumiendo la Promesa con .then() y .catch()
    realizarOperacion(val1, val2, operacion)
        /*Cuando una promesa se "resuelve" (es decir, sale bien), el valor que devuelve viaja directamente dentro del .then()*/
        .then((resultado) => {
            pantalla.innerText = `Resultado: ${resultado}`;
            pantalla.style.color = "green";
        })
        //Con .catch(): Tú controlas el error y le muestras algo amigable al usuario
        .catch((error) => {
            pantalla.innerText = error;
            pantalla.style.color = "red";
        });
}