document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const usuario = form.usuario.value;
        const senha = form.senha.value;

        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ usuario, senha })
            });

            if (response.ok) {
                window.location.href = "/"; 
            } else {
                const data = await response.json();
                alert(data.error || "Usuário ou senha incorretos");
            }
        } catch (error) {
            console.error("Erro ao logar:", error);
            alert("Erro de conexão com o servidor");
        }
    });
});
