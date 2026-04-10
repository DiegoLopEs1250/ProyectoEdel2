from flask import Blueprint, render_template

perfil_bp = Blueprint("perfil_bp", __name__)

@perfil_bp.route("/perfiles")
def perfiles():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Perfiles", "url": None}
    ]
    return render_template("perfiles/index.html", titulo="Perfiles", breadcrumbs=breadcrumbs)

@perfil_bp.route("/perfiles/nuevo")
def nuevo_perfil():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Perfiles", "url": "/perfiles"},
        {"label": "Nuevo", "url": None}
    ]
    return render_template("perfiles/create.html", titulo="Nuevo Perfil", breadcrumbs=breadcrumbs)

@perfil_bp.route("/perfiles/editar/<int:id>")
def editar_perfil(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Perfiles", "url": "/perfiles"},
        {"label": "Editar", "url": None}
    ]
    return render_template("perfiles/edit.html", titulo="Editar Perfil", breadcrumbs=breadcrumbs, perfil_id=id)

@perfil_bp.route("/perfiles/detalle/<int:id>")
def detalle_perfil(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Perfiles", "url": "/perfiles"},
        {"label": "Detalle", "url": None}
    ]
    return render_template("perfiles/detail.html", titulo="Detalle Perfil", breadcrumbs=breadcrumbs, perfil_id=id)