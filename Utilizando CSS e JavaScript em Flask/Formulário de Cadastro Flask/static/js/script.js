document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.getElementById("registrationForm");

    formulario.addEventListener("submit", function (evento) {
        let nome = document.getElementById("username").value.trim();
        let email = document.getElementById("email").value.trim();
        let senha = document.getElementById("password").value.trim();

        let formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (nome === "" || email === "" || senha === "") {
            alert("Por favor, preencha todos os campos!");
            evento.preventDefault();
            return;
        }

        if (!formatoEmail.test(email)) {
            alert("O e-mail digitado não é válido!");
            evento.preventDefault();
        }
    });
});

