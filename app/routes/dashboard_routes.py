from flask import Blueprint, render_template

dashboard_bp = Blueprint("dashboard_bp", __name__)

@dashboard_bp.route("/dashboard")
def dashboard():
    breadcrumbs = [
        {"label": "Inicio", "url": None}
    ]
    return render_template("dashboard.html", titulo="Inicio", breadcrumbs=breadcrumbs)