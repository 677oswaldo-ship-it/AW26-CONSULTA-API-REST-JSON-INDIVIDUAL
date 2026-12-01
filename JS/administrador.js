
let idEdicion = null;

// Agregar personaje
function agregarPersonaje() {
    if (rol != "administrador") return;

    let categoria = document.getElementById("categoria").value;

    if (categoria == "" || categoria == "Todos") {
        alert("Selecciona una categoría");
        return;
    }

    let nombre = prompt("Escribe el nombre del personaje");

    if (nombre == null || nombre.trim() == "") return;

    fetch("https://akabab.github.io/superhero-api/api/all.json")
    .then(function(respuesta) {
        return respuesta.json();
    })
    .then(function(datos) {
        for (let i = 0; i < datos.length; i++) {
            if (datos[i].name.toLowerCase() == nombre.trim().toLowerCase()) {

                for (let j = 0; j < personajes.length; j++) {
                    if (personajes[j].id == datos[i].id) {
                        alert("El personaje ya existe");
                        return;
                    }
                }

                datos[i].categoria = categoria;
                personajes.push(datos[i]);
                guardarCatalogo();
                mostrarPersonajes(categoria);
                alert("Personaje agregado");
                return;
            }
        }
        alert("No se encontró el personaje");
    })
    .catch(function() {
        alert("Error al consultar la API");
    });
}

// Editar personaje
function editarPersonaje(id) {
    if (rol != "administrador") return;

    for (let i = 0; i < personajes.length; i++) {
        if (personajes[i].id == id) {
            idEdicion = id;
            document.getElementById("nombrePersonaje").value = personajes[i].name;
            document.getElementById("categoriaPersonaje").value = personajes[i].categoria;
        }
    }

    document.getElementById("formularioEdicion").style.display = "block";
    document.getElementById("formularioEdicion").scrollIntoView();
}

// Guardar cambios
function guardarEdicion() {
    if (rol != "administrador") return;

    let nombre = document.getElementById("nombrePersonaje").value.trim();
    let categoria = document.getElementById("categoriaPersonaje").value;

    if (nombre == "" || idEdicion == null) {
        alert("Escribe el nombre del personaje");
        return;
    }

    for (let i = 0; i < personajes.length; i++) {
        if (personajes[i].id == idEdicion) {
            personajes[i].name = nombre;
            personajes[i].categoria = categoria;
        }
    }

    guardarCatalogo();
    cancelarEdicion();
    document.getElementById("categoria").value = categoria;
    mostrarPersonajes(categoria);
    alert("Personaje modificado");
}

// Cancelar edición
function cancelarEdicion() {
    idEdicion = null;
    document.getElementById("formularioEdicion").style.display = "none";
}

// Eliminar personaje
function eliminarPersonaje(id) {
    if (rol != "administrador") return;

    if (confirm("¿Deseas eliminar este personaje?")) {
        for (let i = 0; i < personajes.length; i++) {
            if (personajes[i].id == id) {
                personajes.splice(i, 1);
                break;
            }
        }

        cancelarEdicion();
        guardarCatalogo();
        mostrarPersonajes(categoriaActual);
        alert("Personaje eliminado");
    }
}
