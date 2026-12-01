
let personajes = [];
let usuario = sessionStorage.getItem("usuario");
let rol = sessionStorage.getItem("rol");
let categoriaActual = "Todos";
let favoritosActivos = false;
let catalogoListo = false;

let ids = [346,149,107,332,659,196,75,356,638,717,234,275,303,630,566,299,423,222,414,680];

let categorias = [
    "Avengers","Avengers","Avengers","Avengers","Avengers",
    "X-Men","X-Men","X-Men","X-Men","X-Men",
    "Guardianes","Guardianes","Guardianes","Guardianes","Guardianes",
    "Villanos","Villanos","Villanos","Villanos","Villanos"
];

// Comprobar sesión
if (usuario == null || (rol != "administrador" && rol != "usuario")) {
    window.location.href = "login.html";
} else {
    document.getElementById("nombreUsuario").textContent = usuario + " (" + rol + ")";

    if (rol == "usuario") {
        document.getElementById("botonFavoritos").style.display = "block";
    }

    cargarPersonajes();
}

// Consultar API
function cargarPersonajes() {
    let guardados = localStorage.getItem("marvelPersonajes");

    if (guardados != null) {
        personajes = JSON.parse(guardados);
        prepararCatalogo();
    } else {
        fetch("https://akabab.github.io/superhero-api/api/all.json")
        .then(function(respuesta) {
            return respuesta.json();
        })
        .then(function(datos) {
            for (let i = 0; i < ids.length; i++) {
                for (let j = 0; j < datos.length; j++) {
                    if (datos[j].id == ids[i]) {
                        datos[j].categoria = categorias[i];
                        personajes.push(datos[j]);
                        break;
                    }
                }
            }
            guardarCatalogo();
            prepararCatalogo();
        })
        .catch(function() {
            mensaje("No se pudieron cargar los personajes.");
        });
    }
}

// Preparar catálogo
function prepararCatalogo() {
    catalogoListo = true;
    if (rol == "administrador") {
        document.getElementById("botonAgregar").style.display = "inline-block";
    }
    mensaje("Selecciona una categoría y presiona Buscar.");
}

// Guardar catálogo
function guardarCatalogo() {
    localStorage.setItem("marvelPersonajes", JSON.stringify(personajes));
}

// Mostrar mensajes
function mensaje(texto) {
    document.getElementById("catalogo").innerHTML =
        '<p class="text-center text-light">' + texto + '</p>';
}

// Buscar categoría
function buscarCategoria() {
    let categoria = document.getElementById("categoria").value;

    if (categoria == "") {
        alert("Selecciona una categoría");
    } else {
        mostrarPersonajes(categoria);
    }
}

// Mostrar catálogo completo
function mostrarCatalogo() {
    document.getElementById("categoria").value = "Todos";
    mostrarPersonajes("Todos");
}

// Revisar información
function revisarDato(dato) {
    if (dato == null || dato == "" || dato == "-") {
        return "No disponible";
    }
    return dato;
}

// Crear tarjeta
function crearTarjeta(p) {
    let botones = "";

    if (rol == "administrador") {
        botones = `
            <button class="btn btn-outline-light btn-sm" onclick="editarPersonaje(${p.id})">Editar</button>
            <button class="btn btn-danger btn-sm" onclick="eliminarPersonaje(${p.id})">Eliminar</button>`;
    } else if (favoritosActivos) {
        botones = `<button class="btn btn-danger btn-sm" onclick="quitarFavorito(${p.id})">Quitar favorito</button>`;
    } else {
        botones = `<button class="btn btn-danger btn-sm" onclick="agregarFavorito(${p.id})">Agregar favorito</button>`;
    }

    return `
        <div class="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
            <div class="card bg-dark text-white border-secondary h-100">
                <img src="${p.images.md}" class="card-img-top" alt="${p.name}">
                <div class="card-body text-center">
                    <h5>${p.name}</h5>
                    <span class="badge bg-danger">${p.categoria}</span>

                    <details class="mt-3 text-start">
                        <summary class="text-light">Ver información</summary>
                        <p class="small mt-3">Nombre completo: ${revisarDato(p.biography.fullName)}</p>
                        <p class="small">Primera aparición: ${revisarDato(p.biography.firstAppearance)}</p>
                        <p class="small">Editorial: ${revisarDato(p.biography.publisher)}</p>
                    </details>

                    <div class="d-flex justify-content-center gap-2 mt-3">
                        ${botones}
                    </div>
                </div>
            </div>
        </div>`;
}

// Mostrar personajes
function mostrarPersonajes(categoria) {
    if (catalogoListo == false) return;

    categoriaActual = categoria;
    favoritosActivos = false;

    document.getElementById("tituloCatalogo").textContent = "Catálogo: " + categoria;

    let contenido = "";

    for (let i = 0; i < personajes.length; i++) {
        if (categoria == "Todos" || personajes[i].categoria == categoria) {
            contenido += crearTarjeta(personajes[i]);
        }
    }

    if (contenido == "") {
        mensaje("No hay personajes disponibles.");
    } else {
        document.getElementById("catalogo").innerHTML = contenido;
    }
}

// Cerrar sesión
function cerrarSesion() {
    sessionStorage.clear();
    window.location.href = "login.html";
}
