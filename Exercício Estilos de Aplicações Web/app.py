from flask import Flask, jsonify, request, session, redirect, url_for, render_template

app = Flask(__name__)
app.secret_key = "chave_secreta"

produtos = [
    {"id": 1, "nome": "Espresso", "preco": 7},
    {"id": 2, "nome": "Cappuccino Italiano", "preco": 12},
    {"id": 3, "nome": "Shakerato Clássico", "preco": 14},
    {"id": 4, "nome": "Latte", "preco": 11},
    {"id": 5, "nome": "Affogato", "preco": 16},
    {"id": 6, "nome": "Cappuccino", "preco": 12},
    {"id": 7, "nome": "Mocha D'leite", "preco": 13},
]

#HTML ROTAS
@app.route("/")
def home():
    return render_template("index.html")

@app.route("/sobre")
def sobre():
    return render_template("sobre.html")

@app.route("/cardapio")
def cardapio():
    return render_template("cardapio.html")

@app.route("/carrinho")
def carrinho_page():
    return render_template("carrinho.html")

@app.route("/contatos")
def contatos():
    return render_template("contatos.html")

@app.route("/login")
def login_page():
    return render_template("login.html")

#JS (LOGIN API)
@app.route("/api/login", methods=["GET", "POST"])
def api_login():
    if request.method == "POST":
        data = request.get_json()
        usuario = data.get("usuario")
        senha = data.get("senha")

        if usuario == "admin" and senha == "123":
            session["usuario"] = usuario  
            session["carrinho"] = []     
            return jsonify({"status": "ok"}), 200
        else:
            return jsonify({"error": "Usuário ou senha incorretos"}), 401

    return render_template("login.html")


# LOGOUT API - Limpeza 
@app.route("/api/logout", methods=["GET", "POST"])
def api_logout():
    session.clear()
    return jsonify({"success": True, "message": "Logout bem-sucedido"})

@app.route("/api/produtos", methods=["GET", "POST"])
def api_produtos():
    return jsonify(produtos)

#ITENS E PEDIDO
@app.route("/api/carrinho", methods=["GET", "POST"])
def api_carrinho():
    if "usuario" not in session:
        return jsonify({"error": "Usuário não autenticado"}), 401

    carrinho_atual = session.get("carrinho", [])
    total = sum(item["preco"] * item["quantidade"] for item in carrinho_atual)

    return jsonify({
        "carrinho": carrinho_atual,
        "total": total
    })

# PEDIDO ID 
@app.route("/api/adicionar/<int:id>", methods=["POST"])
def api_adicionar(id):
    if "usuario" not in session:
        return jsonify({"error": "Usuário não autenticado"}), 401

    produto = next((p for p in produtos if p["id"] == id), None)

    if not produto:
        return jsonify({"error": "Produto não encontrado"}), 404

    carrinho_atual = session.get("carrinho", [])
    existente = next((item for item in carrinho_atual if item["id"] == id), None)

    if existente:
        existente["quantidade"] += 1
    else:
        carrinho_atual.append({
            "id": produto["id"],
            "nome": produto["nome"],
            "preco": produto["preco"],
            "quantidade": 1
        })

    session["carrinho"] = carrinho_atual

    return jsonify({
        "success": True,
        "message": f"{produto['nome']} adicionado ao carrinho",
        "carrinho": carrinho_atual
    })


if __name__ == "__main__":
    app.run(debug=True)

