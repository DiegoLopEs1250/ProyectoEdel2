from flask import Blueprint, render_template, request

error_bp = Blueprint("error_bp", __name__)

@error_bp.app_errorhandler(401)
def error_401(error):
    return render_template("errors/401.html"), 401

@error_bp.app_errorhandler(403)
def error_403(error):
    return render_template("errors/403.html"), 403

@error_bp.app_errorhandler(404)
def error_404(error):
    return render_template("errors/404.html"), 404

@error_bp.app_errorhandler(500)
def error_500(error):
    return render_template("errors/500.html"), 500

@error_bp.route("/error")
def error_general():
    titulo = request.args.get("titulo", "Ocurrió un problema")
    mensaje = request.args.get("mensaje", "Ha ocurrido un error inesperado.")
    codigo = request.args.get("codigo", "Error")

    return render_template(
        "errors/error_general.html",
        mostrar_navbar=False,
        titulo_error=titulo,
        mensaje_error=mensaje,
        codigo_error=codigo
    )