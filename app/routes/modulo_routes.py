from flask import Blueprint, render_template

modulo_bp = Blueprint("modulo_bp", __name__)

@modulo_bp.route("/modulos")
def modulos():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Módulos", "url": None}
    ]
    return render_template("modulos/index.html", titulo="Módulos", breadcrumbs=breadcrumbs)

@modulo_bp.route("/modulos/nuevo")
def nuevo_modulo():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Módulos", "url": "/modulos"},
        {"label": "Nuevo", "url": None}
    ]
    return render_template("modulos/create.html", titulo="Nuevo Módulo", breadcrumbs=breadcrumbs)

@modulo_bp.route("/modulos/editar/<int:id>")
def editar_modulo(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Módulos", "url": "/modulos"},
        {"label": "Editar", "url": None}
    ]
    return render_template("modulos/edit.html", titulo="Editar Módulo", breadcrumbs=breadcrumbs, modulo_id=id)

@modulo_bp.route("/modulos/detalle/<int:id>")
def detalle_modulo(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Módulos", "url": "/modulos"},
        {"label": "Detalle", "url": None}
    ]
    return render_template("modulos/detail.html", titulo="Detalle Módulo", breadcrumbs=breadcrumbs, modulo_id=id)