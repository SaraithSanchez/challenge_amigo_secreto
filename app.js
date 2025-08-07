// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.

// El array donde se guardarán los nombres.

let amigos = [];

function agregarAmigo() {
    // Capturar el valor del campo de entrada.
    const campoNombre = document.getElementById('amigo');
    const nombreIngresado = campoNombre.value;

    // Validar que la entrada no esté vacía.
    if (nombreIngresado === '') {
        alert("Por favor, inserte un nombre.");
        return; // Detiene la función.
    }

    // Actualizar el array de amigos.
    amigos.push(nombreIngresado);

    // Limpiar el campo de entrada.
    campoNombre.value = '';
    
    
    // Mostramos el nombre en la lista de la pantalla.
    const listaHTML = document.getElementById('listaAmigos');
    listaHTML.innerHTML += `<li>${nombreIngresado}</li>`;
}


function sortearAmigo() {
    // Validar que haya amigos disponibles.
    if (amigos.length === 0) {
        alert("¡No hay amigos en la lista para sortear!");
        return; // Detiene la función.
    }

    // Generar un índice aleatorio usando Math.random() y Math.floor().
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);

    //Obtener el nombre sorteado con el índice.
    const amigoSorteado = amigos[indiceAleatorio];

    // Mostrar el resultado en la pantalla.
    const resultadoHTML = document.getElementById('resultado');
    resultadoHTML.innerHTML = `El amigo sorteado es: <strong>${amigoSorteado}</strong>`;
}

