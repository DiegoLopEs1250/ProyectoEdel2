from flask import Blueprint, jsonify, request
from app.extensions import db
from app.models import PermisoPerfil

api_permiso_bp = Blueprint("api_permiso_bp", __name__)

@api_permiso_bp.route("/api/permisos-perfil", methods=["GET"])
def api_listar_permisos():
    permisos = PermisoPerfil.query.order_by(PermisoPerfil.id.asc()).all()

    return jsonify([
        {
            "id": permiso.id,
            "idModulo": permiso.idModulo,
            "idPerfil": permiso.idPerfil,
            "bitAgregar": permiso.bitAgregar,
            "bitEditar": permiso.bitEditar,
            "bitConsulta": permiso.bitConsulta,
            "bitEliminar": permiso.bitEliminar,
            "bitDetalle": permiso.bitDetalle
        }
        for permiso in permisos
    ])


@api_permiso_bp.route("/api/permisos-perfil/<int:id>", methods=["GET"])
def api_obtener_permiso(id):
    permiso = PermisoPerfil.query.get(id)

    if not permiso:
        return jsonify({"message": "Permiso no encontrado."}), 404

    return jsonify({
        "id": permiso.id,
        "idModulo": permiso.idModulo,
        "idPerfil": permiso.idPerfil,
        "bitAgregar": permiso.bitAgregar,
        "bitEditar": permiso.bitEditar,
        "bitConsulta": permiso.bitConsulta,
        "bitEliminar": permiso.bitEliminar,
        "bitDetalle": permiso.bitDetalle
    })


@api_permiso_bp.route("/api/permisos-perfil", methods=["POST"])
def api_crear_permiso():
    data = request.get_json(silent=True) or {}

    campos_requeridos = ["idModulo", "idPerfil"]

    for campo in campos_requeridos:
        if campo not in data or data[campo] in [None, ""]:
            return jsonify({"message": f"El campo {campo} es obligatorio."}), 400

    existe = PermisoPerfil.query.filter_by(
        idModulo=int(data["idModulo"]),
        idPerfil=int(data["idPerfil"])
    ).first()

    if existe:
        return jsonify({"message": "Ya existe un permiso para ese perfil y módulo."}), 400

    nuevo_permiso = PermisoPerfil(
        idModulo=int(data["idModulo"]),
        idPerfil=int(data["idPerfil"]),
        bitAgregar=bool(data.get("bitAgregar", False)),
        bitEditar=bool(data.get("bitEditar", False)),
        bitConsulta=bool(data.get("bitConsulta", False)),
        bitEliminar=bool(data.get("bitEliminar", False)),
        bitDetalle=bool(data.get("bitDetalle", False))
    )

    db.session.add(nuevo_permiso)
    db.session.commit()

    return jsonify({
        "message": "Permiso creado correctamente.",
        "data": {
            "id": nuevo_permiso.id,
            "idModulo": nuevo_permiso.idModulo,
            "idPerfil": nuevo_permiso.idPerfil,
            "bitAgregar": nuevo_permiso.bitAgregar,
            "bitEditar": nuevo_permiso.bitEditar,
            "bitConsulta": nuevo_permiso.bitConsulta,
            "bitEliminar": nuevo_permiso.bitEliminar,
            "bitDetalle": nuevo_permiso.bitDetalle
        }
    }), 201


@api_permiso_bp.route("/api/permisos-perfil/<int:id>", methods=["PUT"])
def api_actualizar_permiso(id):
    permiso = PermisoPerfil.query.get(id)

    if not permiso:
        return jsonify({"message": "Permiso no encontrado."}), 404

    data = request.get_json(silent=True) or {}

    campos_requeridos = ["idModulo", "idPerfil"]

    for campo in campos_requeridos:
        if campo not in data or data[campo] in [None, ""]:
            return jsonify({"message": f"El campo {campo} es obligatorio."}), 400

    duplicado = PermisoPerfil.query.filter(
        PermisoPerfil.idModulo == int(data["idModulo"]),
        PermisoPerfil.idPerfil == int(data["idPerfil"]),
        PermisoPerfil.id != id
    ).first()

    if duplicado:
        return jsonify({"message": "Ya existe otro permiso para ese perfil y módulo."}), 400

    permiso.idModulo = int(data["idModulo"])
    permiso.idPerfil = int(data["idPerfil"])
    permiso.bitAgregar = bool(data.get("bitAgregar", False))
    permiso.bitEditar = bool(data.get("bitEditar", False))
    permiso.bitConsulta = bool(data.get("bitConsulta", False))
    permiso.bitEliminar = bool(data.get("bitEliminar", False))
    permiso.bitDetalle = bool(data.get("bitDetalle", False))

    db.session.commit()

    return jsonify({
        "message": "Permiso actualizado correctamente.",
        "data": {
            "id": permiso.id,
            "idModulo": permiso.idModulo,
            "idPerfil": permiso.idPerfil,
            "bitAgregar": permiso.bitAgregar,
            "bitEditar": permiso.bitEditar,
            "bitConsulta": permiso.bitConsulta,
            "bitEliminar": permiso.bitEliminar,
            "bitDetalle": permiso.bitDetalle
        }
    })


@api_permiso_bp.route("/api/permisos-perfil/<int:id>", methods=["DELETE"])
def api_eliminar_permiso(id):
    permiso = PermisoPerfil.query.get(id)

    if not permiso:
        return jsonify({"message": "Permiso no encontrado."}), 404

    db.session.delete(permiso)
    db.session.commit()

    return jsonify({"message": "Permiso eliminado correctamente."})