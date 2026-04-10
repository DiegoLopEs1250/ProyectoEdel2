from flask import Blueprint, render_template

principales_bp = Blueprint("principales_bp", __name__)

@principales_bp.route("/principal1/principal1-1")
def principal1_1():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Principal 1", "url": "#"},
        {"label": "Principal 1.1", "url": None}
    ]
    return render_template("principal1_1.html", titulo="Principal 1.1", breadcrumbs=breadcrumbs)

@principales_bp.route("/principal1/principal1-2")
def principal1_2():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Principal 1", "url": "#"},
        {"label": "Principal 1.2", "url": None}
    ]
    return render_template("principal1_2.html", titulo="Principal 1.2", breadcrumbs=breadcrumbs)

@principales_bp.route("/principal2/principal2-1")
def principal2_1():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Principal 2", "url": "#"},
        {"label": "Principal 2.1", "url": None}
    ]
    return render_template("principal2_1.html", titulo="Principal 2.1", breadcrumbs=breadcrumbs)

@principales_bp.route("/principal2/principal2-2")
def principal2_2():
    breadcrumbs = [
        {"label": "Inicio", "url": "/dashboard"},
        {"label": "Principal 2", "url": "#"},
        {"label": "Principal 2.2", "url": None}
    ]
    return render_template("principal2_2.html", titulo="Principal 2.2", breadcrumbs=breadcrumbs)