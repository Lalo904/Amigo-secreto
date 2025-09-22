// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
// app.js
let amigos = [];

function agregarAmigo() {
    const input = document.getElementById('amigo');
    const nombre = input.value.trim();
    const listaAmigos = document.getElementById('listaAmigos');
    const resultado = document.getElementById('resultado');
    
    // Validar que el nombre no esté vacío
    if (nombre === '') {
        alert('Por favor ingresa un nombre válido');
        return;
    }
    
    // Agregar el nombre al array
    amigos.push(nombre);
    
    // Limpiar el input
    input.value = '';
    input.focus();
    
    // Actualizar la lista visual
    actualizarListaAmigos();
    
    // Limpiar resultado si existe
    resultado.innerHTML = '';
}

function actualizarListaAmigos() {
    const listaAmigos = document.getElementById('listaAmigos');
    
    // Limpiar la lista
    listaAmigos.innerHTML = '';
    
    // Si no hay amigos, mostrar mensaje
    if (amigos.length === 0) {
        const mensaje = document.createElement('li');
        mensaje.textContent = 'No hay amigos añadidos aún';
        mensaje.classList.add('empty-message');
        listaAmigos.appendChild(mensaje);
        return;
    }
    
    // Agregar cada amigo a la lista
    amigos.forEach(amigo => {
        const item = document.createElement('li');
        item.textContent = amigo;
        listaAmigos.appendChild(item);
    });
}

function sortearAmigo() {
    const resultado = document.getElementById('resultado');
    
    // Validar que haya amigos para sortear
    if (amigos.length === 0) {
        alert('Debes añadir al menos un amigo para hacer el sorteo');
        return;
    }
    
    // Seleccionar un amigo aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    resultado.innerHTML = '';
    const titulo = document.createElement('h3');
    titulo.textContent = '¡Tu amigo secreto es:';
    
    const nombre = document.createElement('p');
    nombre.textContent = amigoSecreto;
    nombre.classList.add('resultado-nombre');
    
    const mensaje = document.createElement('p');
    mensaje.textContent = '¡Prepárate para darle un regalo especial!';
    mensaje.classList.add('resultado-mensaje');
    
    resultado.appendChild(titulo);
    resultado.appendChild(nombre);
    resultado.appendChild(mensaje);
}

// Inicializar la lista al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    actualizarListaAmigos();
    
    // Permitir agregar amigos con la tecla Enter
    document.getElementById('amigo').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            agregarAmigo();
        }
    });
});