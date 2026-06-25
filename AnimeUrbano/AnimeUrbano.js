document
.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const correo =
    document.getElementById("correo").value;

    const password =
    document.getElementById("password").value;

    const usuario =
    JSON.parse(
        localStorage.getItem("usuario")
    );

    if(
        usuario &&
        usuario.correo === correo &&
        usuario.password === password
    ){

        alert("Bienvenido " + usuario.nombre);

        window.location.href =
        "PaginaAU.html";

    }else{

        alert(
        "Correo o contraseña incorrectos"
        );

    }

});