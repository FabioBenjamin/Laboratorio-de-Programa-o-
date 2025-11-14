from flask import Flask, render_template, request, flash, redirect, url_for, session

app = Flask(__name__)
app.secret_key = 'sua_chave_secreta_aqui'

@app.route('/')
def index():
    return redirect(url_for('registrarUsuario'))

@app.route('/registrarUsuario', methods=['GET', 'POST'])
def registrarUsuario():
    if 'usuarios' not in session:
        session['usuarios'] = []

    if request.method == 'POST':
        username = request.form['username']
        email = request.form['email']
        password = request.form['password']

        if not username or not email or not password:
            flash('Todos os campos são obrigatórios!', 'danger')
        else:
            usuario = {'username': username, 'email': email, 'password': password}
            usuarios = session['usuarios']
            usuarios.append(usuario)
            session['usuarios'] = usuarios
            flash(f'Usuário {username} cadastrado com sucesso!', 'success')
            return redirect(url_for('registrarUsuario'))

    return render_template('formulario.html')
