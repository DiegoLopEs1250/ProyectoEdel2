from flask import Blueprint, render_template

usuario_bp = Blueprint("usuario_bp", __name__)

@usuario_bp.route("/usuarios")
def usuarios():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Usuarios", "url": None}
    ]
    return render_template("usuarios/index.html", titulo="Usuarios", breadcrumbs=breadcrumbs)

@usuario_bp.route("/usuarios/nuevo")
def nuevo_usuario():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Usuarios", "url": "/usuarios"},
        {"label": "Nuevo", "url": None}
    ]
    return render_template("usuarios/create.html", titulo="Nuevo Usuario", breadcrumbs=breadcrumbs)

@usuario_bp.route("/usuarios/editar/<int:id>")
def editar_usuario(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Usuarios", "url": "/usuarios"},
        {"label": "Editar", "url": None}
    ]
    return render_template("usuarios/edit.html", titulo="Editar Usuario", breadcrumbs=breadcrumbs, usuario_id=id)

@usuario_bp.route("/usuarios/detalle/<int:id>")
def detalle_usuario(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Usuarios", "url": "/usuarios"},
        {"label": "Detalle", "url": None}
    ]
    return render_template("usuarios/detail.html", titulo="Detalle Usuario", breadcrumbs=breadcrumbs, usuario_id=id)