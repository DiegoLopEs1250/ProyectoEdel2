from flask import Blueprint, current_app, jsonify, request
from app.models import Usuario
import jwt
import datetime

api_auth_bp = Blueprint("api_auth_bp", __name__)

@api_auth_bp.route("/api/auth/login", methods=["POST"])
def api_login():
    data = request.get_json(silent=True) or {}

    str_correo = (data.get("strCorreo") or "").strip()
    str_pwd = (data.get("strPwd") or "").strip()

    if not str_correo or not str_pwd:
        return jsonify({
            "message": "Correo y contraseña son obligatorios."
        }), 400

    user = Usuario.query.filter_by(strCorreo=str_correo, strPwd=str_pwd).first()

    if not user:
        return jsonify({
            "message": "Correo o contraseña incorrectos."
        }), 401

    if user.idEstadoUsuario != 1:
        return jsonify({
            "message": "El usuario está inactivo y no puede ingresar al sistema."
        }), 403

    payload = {
        "unique_name": str(user.id),
        "NombreUsuario": user.strNombreUsuario or "",
        "IdPerfil": str(user.idPerfil),
        "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=2),
        "iat": datetime.datetime.utcnow()
    }

    token = jwt.encode(
        payload,
        current_app.config["JWT_SECRET_KEY"],
        algorithm="HS256"
    )

    return jsonify({
        "token": token
    }), 200