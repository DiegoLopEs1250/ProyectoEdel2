from flask import Blueprint, jsonify
from app.models import EstadoUsuario

api_estado_bp = Blueprint("api_estado_bp", __name__)

@api_estado_bp.route("/api/estados-usuario", methods=["GET"])
def api_listar_estados_usuario():
    estados = EstadoUsuario.query.order_by(EstadoUsuario.id.asc()).all()

    return jsonify([
        {
            "id": estado.id,
            "strDescripcion": estado.strDescripcion
        }
        for estado in estados
    ])