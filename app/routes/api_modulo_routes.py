from flask import Blueprint, jsonify, request
from app.extensions import db
from app.models import Modulo, PermisoPerfil

api_modulo_bp = Blueprint("api_modulo_bp", __name__)

@api_modulo_bp.route("/api/modulos", methods=["GET"])
def api_listar_modulos():
    modulos = Modulo.query.order_by(Modulo.id.asc()).all()

    return jsonify([
        {
            "id": modulo.id,
            "strNombreModulo": modulo.strNombreModulo
        }
        for modulo in modulos
    ])


@api_modulo_bp.route("/api/modulos/<int:id>", methods=["GET"])
def api_obtener_modulo(id):
    modulo = Modulo.query.get(id)

    if not modulo:
        return jsonify({"message": "Módulo no encontrado."}), 404

    return jsonify({
        "id": modulo.id,
        "strNombreModulo": modulo.strNombreModulo
    })


@api_modulo_bp.route("/api/modulos", methods=["POST"])
def api_crear_modulo():
    data = request.get_json(silent=True) or {}

    str_nombre_modulo = (data.get("strNombreModulo") or "").strip()

    if not str_nombre_modulo:
        return jsonify({"message": "El nombre del módulo es obligatorio."}), 400

    existe = Modulo.query.filter(
        db.func.lower(Modulo.strNombreModulo) == str_nombre_modulo.lower()
    ).first()

    if existe:
        return jsonify({"message": "Ya existe un módulo con ese nombre."}), 400

    nuevo_modulo = Modulo(
        strNombreModulo=str_nombre_modulo
    )

    db.session.add(nuevo_modulo)
    db.session.commit()

    return jsonify({
        "message": "Módulo creado correctamente.",
        "data": {
            "id": nuevo_modulo.id,
            "strNombreModulo": nuevo_modulo.strNombreModulo
        }
    }), 201


@api_modulo_bp.route("/api/modulos/<int:id>", methods=["PUT"])
def api_actualizar_modulo(id):
    modulo = Modulo.query.get(id)

    if not modulo:
        return jsonify({"message": "Módulo no encontrado."}), 404

    data = request.get_json(silent=True) or {}

    str_nombre_modulo = (data.get("strNombreModulo") or "").strip()

    if not str_nombre_modulo:
        return jsonify({"message": "El nombre del módulo es obligatorio."}), 400

    duplicado = Modulo.query.filter(
        db.func.lower(Modulo.strNombreModulo) == str_nombre_modulo.lower(),
        Modulo.id != id
    ).first()

    if duplicado:
        return jsonify({"message": "Ya existe otro módulo con ese nombre."}), 400

    modulo.strNombreModulo = str_nombre_modulo
    db.session.commit()

    return jsonify({
        "message": "Módulo actualizado correctamente.",
        "data": {
            "id": modulo.id,
            "strNombreModulo": modulo.strNombreModulo
        }
    })


@api_modulo_bp.route("/api/modulos/<int:id>", methods=["DELETE"])
def api_eliminar_modulo(id):
    modulo = Modulo.query.get(id)

    if not modulo:
        return jsonify({"message": "Módulo no encontrado."}), 404

    tiene_permisos = PermisoPerfil.query.filter_by(idModulo=id).first()
    if tiene_permisos:
        return jsonify({
            "message": "No se puede eliminar el módulo porque tiene permisos asociados."
        }), 400

    db.session.delete(modulo)
    db.session.commit()

    return jsonify({"message": "Módulo eliminado correctamente."})