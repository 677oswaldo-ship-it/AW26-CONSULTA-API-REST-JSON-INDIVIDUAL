
// Obtener favoritos
function obtenerFavoritos() {
    let datos = localStorage.getItem("favoritos_" + usuario);

    if (datos == null) {
        return [];
    } else {
        return JSON.parse(datos);
    }
}

// Agregar favorito
function agregarFavorito(id) {
    if (rol != "usuario") return;

    let favoritos = obtenerFavoritos();

    for (let i = 0; i < favoritos.length; i++) {
        if (favoritos[i] == id) {
            alert("El personaje ya está en favoritos");
            return;
        }
    }

    favoritos.push(id);
    localStorage.setItem("favoritos_" + usuario, JSON.stringify(favoritos));
    alert("Personaje agregado a favoritos");
}

// Consultar favoritos
function verFavoritos() {
    if (rol != "usuario" || catalogoListo == false) return;

    favoritosActivos = true;

    document.getElementById("tituloCatalogo").textContent = "Mis favoritos";

    let favoritos = obtenerFavoritos();
    let contenido = "";

    for (let i = 0; i < personajes.length; i++) {
        for (let j = 0; j < favoritos.length; j++) {
            if (personajes[i].id == favoritos[j]) {
                contenido += crearTarjeta(personajes[i]);
            }
        }
    }

    if (contenido == "") {
        mensaje("Todavía no tienes favoritos.");
    } else {
        document.getElementById("catalogo").innerHTML = contenido;
    }
}

// Quitar favorito
function quitarFavorito(id) {
    if (rol != "usuario") return;

    let favoritos = obtenerFavoritos();

    for (let i = 0; i < favoritos.length; i++) {
        if (favoritos[i] == id) {
            favoritos.splice(i, 1);
            break;
        }
    }

    localStorage.setItem("favoritos_" + usuario, JSON.stringify(favoritos));
    verFavoritos();
}
