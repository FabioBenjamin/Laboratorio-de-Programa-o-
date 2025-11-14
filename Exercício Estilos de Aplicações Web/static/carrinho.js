function carregarCarrinho() {
  fetch("/api/carrinho")
    .then(function(resp) {
      if (resp.status === 401) {
        document.getElementById("cart-items").innerHTML = "<p>Faça login para acessar seu carrinho.</p>";
        document.getElementById("btn-finalizar").style.display = "none";
        return null;
      }
      return resp.json();
    })
    .then(function(data) {
      if (!data) return;

      var itemsDiv = document.getElementById("cart-items");
      var totalDiv = document.getElementById("cart-total");

      itemsDiv.innerHTML = "";

      if (data.carrinho.length === 0) {
        itemsDiv.innerHTML = "<p>Seu carrinho está vazio.</p>";
        totalDiv.innerHTML = "";
        return;
      }

      data.carrinho.forEach(function(item) {
        var div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
          <span>${item.nome}</span>
          <span>R$ ${item.preco},00</span>
        `;
        itemsDiv.appendChild(div);
      });

      totalDiv.textContent = "Total: R$ " + data.total + ",00";
    })
    .catch(function(err) {
      console.error("Erro ao carregar carrinho:", err);
    });
}

document.getElementById("btn-finalizar").addEventListener("click", function() {
  alert("Compra finalizada com sucesso!");
});

carregarCarrinho();
