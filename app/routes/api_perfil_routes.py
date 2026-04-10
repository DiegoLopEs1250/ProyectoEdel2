from flask import Blueprint, jsonify, request
from app.extensions import db
from app.models import Perfil, Usuario, PermisoPerfil

api_perfil_bp = Blueprint("api_perfil_bp", __name__)

@api_perfil_bp.route("/api/perfiles", methods=["GET"])
def api_listar_perfiles():
    perfiles = Perfil.query.order_by(Perfil.id.asc()).all()

    return jsonify([
        {
            "id": perfil.id,
            "strNombrePerfil": perfil.strNombrePerfil,
            "bitAdministrador": perfil.bitAdministrador
        }
        for perfil in perfiles
    ])


@api_perfil_bp.route("/api/perfiles/<int:id>", methods=["GET"])
def api_obtener_perfil(id):
    perfil = Perfil.query.get(id)

    if not perfil:
        return jsonify({"message": "Perfil no encontrado."}), 404

    return jsonify({
        "id": perfil.id,
        "strNombrePerfil": perfil.strNombrePerfil,
        "bitAdministrador": perfil.bitAdministrador
    })


@api_perfil_bp.route("/api/perfiles", methods=["POST"])
def api_crear_perfil():
    data = request.get_json(silent=True) or {}

    str_nombre_perfil = (data.get("strNombrePerfil") or "").strip()
    bit_administrador = bool(data.get("bitAdministrador", False))

    if not str_nombre_perfil:
        return jsonify({"message": "El nombre del perfil es obligatorio."}), 400

    existe = Perfil.query.filter(
        db.func.lower(Perfil.strNombrePerfil) == str_nombre_perfil.lower()
    ).first()

    if existe:
        return jsonify({"message": "Ya existe un perfil con ese nombre."}), 400

    nuevo_perfil = Perfil(
        strNombrePerfil=str_nombre_perfil,
        bitAdministrador=bit_administrador
    )

    db.session.add(nuevo_perfil)
    db.session.commit()

    return jsonify({
        "message": "Perfil creado correctamente.",
        "data": {
            "id": nuevo_perfil.id,
            "strNombrePerfil": nuevo_perfil.strNombrePerfil,
            "bitAdministrador": nuevo_perfil.bitAdministrador
        }
    }), 201


@api_perfil_bp.route("/api/perfiles/<int:id>", methods=["PUT"])
def api_actualizar_perfil(id):
    perfil = Perfil.query.get(id)

    if not perfil:
        return jsonify({"message": "Perfil no encontrado."}), 404

    data = request.get_json(silent=True) or {}

    str_nombre_perfil = (data.get("strNombrePerfil") or "").strip()
    bit_administrador = bool(data.get("bitAdministrador", False))

    if not str_nombre_perfil:
        return jsonify({"message": "El nombre del perfil es obligatorio."}), 400

    duplicado = Perfil.query.filter(
        db.func.lower(Perfil.strNombrePerfil) == str_nombre_perfil.lower(),
        Perfil.id != id
    ).first()

    if duplicado:
        return jsonify({"message": "Ya existe otro perfil con ese nombre."}), 400

    perfil.strNombrePerfil = str_nombre_perfil
    perfil.bitAdministrador = bit_administrador

    db.session.commit()

    return jsonify({
        "message": "Perfil actualizado correctamente.",
        "data": {
            "id": perfil.id,
            "strNombrePerfil": perfil.strNombrePerfil,
            "bitAdministrador": perfil.bitAdministrador
        }
    })


@api_perfil_bp.route("/api/perfiles/<int:id>", methods=["DELETE"])
def api_eliminar_perfil(id):
    perfil = Perfil.query.get(id)

    if not perfil:
        return jsonify({"message": "Perfil no encontrado."}), 404

    tiene_usuarios = Usuario.query.filter_by(idPerfil=id).first()
    if tiene_usuarios:
        return jsonify({
            "message": "No se puede eliminar el perfil porque tiene usuarios asociados."
        }), 400

    tiene_permisos = PermisoPerfil.query.filter_by(idPerfil=id).first()
    if tiene_permisos:
        return jsonify({
            "message": "No se puede eliminar el perfil porque tiene permisos asociados."
        }), 400

    db.session.delete(perfil)
    db.session.commit()

    return jsonify({"message": "Perfil eliminado correctamente."})