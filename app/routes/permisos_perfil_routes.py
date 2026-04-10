from flask import Blueprint, render_template

permisos_perfil_bp = Blueprint("permisos_perfil_bp", __name__)

@permisos_perfil_bp.route("/permisos-perfil")
def permisos_perfil():
    breadcrumbs = [
        {"label": "Inicio", "url": "/usuarios"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Permisos-Perfil", "url": None}
    ]
    return render_template("permisos_perfil/index.html", titulo="Permisos-Perfil", breadcrumbs=breadcrumbs)

@permisos_perfil_bp.route("/permisos-perfil/nuevo")
def nuevo_permiso_perfil():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Permisos-Perfil", "url": "/permisos-perfil"},
        {"label": "Nuevo", "url": None}
    ]
    return render_template("permisos_perfil/create.html", titulo="Nuevo Permiso", breadcrumbs=breadcrumbs)

@permisos_perfil_bp.route("/permisos-perfil/editar/<int:id>")
def editar_permiso_perfil(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Permisos-Perfil", "url": "/permisos-perfil"},
        {"label": "Editar", "url": None}
    ]
    return render_template("permisos_perfil/edit.html", titulo="Editar Permiso", breadcrumbs=breadcrumbs, permiso_id=id)

@permisos_perfil_bp.route("/permisos-perfil/detalle/<int:id>")
def detalle_permiso_perfil(id):
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Permisos-Perfil", "url": "/permisos-perfil"},
        {"label": "Detalle", "url": None}
    ]
    return render_template("permisos_perfil/detail.html", titulo="Detalle Permiso", breadcrumbs=breadcrumbs, permiso_id=id)


@permisos_perfil_bp.route("/permisos-perfil/asignacion")
def asignacion_permisos_perfil():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Seguridad", "url": "#"},
        {"label": "Permisos-Perfil", "url": "/permisos-perfil"},
        {"label": "Asignación", "url": None}
    ]
    return render_template(
        "permisos_perfil/asignacion.html",
        titulo="Asignación de Permisos por Perfil",
        breadcrumbs=breadcrumbs
    )