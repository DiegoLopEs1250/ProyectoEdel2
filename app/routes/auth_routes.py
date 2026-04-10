from flask import Blueprint, current_app, render_template, redirect, url_for

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/login")
def login():
    return render_template(
        "login.html",
        titulo="Login",
        mostrar_navbar=False,
        recaptcha_site_key=current_app.config.get("RECAPTCHA_SITE_KEY", "")
    )

@auth_bp.route("/")
def inicio():
    return redirect(url_for("auth_bp.login"))

@auth_bp.route("/no-autorizado")
def no_autorizado():
    return render_template(
        "errors/401.html",
        mostrar_navbar=False
    ), 401

@auth_bp.route("/acceso-denegado")
def acceso_denegado():
    return render_template("errors/403.html"), 403