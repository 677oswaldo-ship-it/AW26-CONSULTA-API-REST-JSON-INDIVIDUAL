
// Funcion para iniciar sesion
function iniciarSesion() {

    let usuario = document.getElementById("usuario").value.trim();
    let contrasena = document.getElementById("contrasena").value.trim();

    // Comprobar administrador
    if (usuario == "Bryan" && contrasena == "admin123") {

        sessionStorage.setItem("usuario", usuario);
        sessionStorage.setItem("rol", "administrador");

        window.location.href = "superheroes.html";

    }

    // Comprobar usuario final
    else if (usuario == "Kevin" && contrasena == "usuario123") {

        sessionStorage.setItem("usuario", usuario);
        sessionStorage.setItem("rol", "usuario");

        window.location.href = "superheroes.html";

    }

    else {

        alert("Usuario o contraseña incorrectos");

    }

}
