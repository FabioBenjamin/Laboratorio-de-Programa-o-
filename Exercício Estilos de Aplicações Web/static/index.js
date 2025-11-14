function verificarLogin() {
  fetch("/api/carrinho")
    .then(function(resp) {
      const loginLink = document.getElementById("login-link");
      if (resp.status === 401) {
  
        loginLink.textContent = "Login";
        loginLink.href = "/login"; 
        loginLink.onclick = null; 
      } else {
  
        loginLink.textContent = "Logout";
        loginLink.href = "#"; 
        loginLink.onclick = function(e) {
          e.preventDefault(); 
          fetch("/api/logout", { method: "POST" })
            .then(() => {
                alert("Você saiu da sua conta.");
                window.location.href = "/"; 
            });
        };
      }
    })
    .catch(function(err) {
      console.error("Erro ao verificar login:", err);
    });
}

document.addEventListener("DOMContentLoaded", verificarLogin);