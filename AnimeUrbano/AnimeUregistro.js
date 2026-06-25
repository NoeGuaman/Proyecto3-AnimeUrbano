document
.getElementById("registroForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const nombre =
    document.getElementById("nombre").value;

    const correo =
    document.getElementById("correo").value;

    const password =
    document.getElementById("password").value;

    const confirmar =
    document.getElementById("confirmar").value;

    if(password !== confirmar){

        alert("Las contraseñas no coinciden");
        return;

    }

    const usuario = {
        nombre,
        correo,
        password
    };

    localStorage.setItem(
        "usuario",
        JSON.stringify(usuario)
    );

    alert("Registro exitoso");

    window.location.href = "PaginaAU.html";

});