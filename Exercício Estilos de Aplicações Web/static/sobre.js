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
    });
}

document.addEventListener("DOMContentLoaded", function() {
  var textos = document.querySelectorAll(".section p");
  textos.forEach(function(el, i) {
    el.style.opacity = 0;
    setTimeout(function() {
      el.style.transition = "opacity 1s";
      el.style.opacity = 1;
    }, 500 * (i + 1));
  });

  verificarLogin();
});