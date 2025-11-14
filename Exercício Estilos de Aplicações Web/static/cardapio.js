function carregarProdutos() {
  fetch("/api/produtos")
    .then(resp => resp.json())
    .then(function(produtos) {
      var container = document.getElementById("produtos");
      container.innerHTML = "";

      produtos.forEach(function(p) {
        var div = document.createElement("div");
        div.classList.add("item");
        div.innerHTML = `
          <div>
            <div class="name">${p.nome}</div>
            <div class="desc">Produto disponível</div>
          </div>
          <div class="price">R$ ${p.preco},00</div>
          <button onclick="adicionar(${p.id})">Adicionar</button>
        `;
        container.appendChild(div);
      });
    })
    .catch(function(err) {
      console.error("Erro ao carregar produtos:", err);
    });
}

function adicionar(id) {
  fetch("/api/adicionar/" + id, { method: "POST" })
    .then(function(resp) {
      if (resp.status === 401) {
        alert("Faça login primeiro!");
      } else {
        alert("Produto adicionado ao carrinho!");
      }
    });
}

carregarProdutos();