from flask import Blueprint, jsonify, request
from app.extensions import db
from app.models import Usuario

api_usuario_bp = Blueprint("api_usuario_bp", __name__)

@api_usuario_bp.route("/api/usuarios", methods=["GET"])
def api_listar_usuarios():
    usuarios = Usuario.query.order_by(Usuario.id.asc()).all()

    return jsonify([
        {
            "id": usuario.id,
            "strNombreUsuario": usuario.strNombreUsuario,
            "idPerfil": usuario.idPerfil,
            "strPwd": usuario.strPwd,
            "idEstadoUsuario": usuario.idEstadoUsuario,
            "strCorreo": usuario.strCorreo,
            "strNumeroCelular": usuario.strNumeroCelular,
            "strImagen": usuario.strImagen
        }
        for usuario in usuarios
    ])


@api_usuario_bp.route("/api/usuarios/<int:id>", methods=["GET"])
def api_obtener_usuario(id):
    usuario = Usuario.query.get(id)

    if not usuario:
        return jsonify({"message": "Usuario no encontrado."}), 404

    return jsonify({
        "id": usuario.id,
        "strNombreUsuario": usuario.strNombreUsuario,
        "idPerfil": usuario.idPerfil,
        "strPwd": usuario.strPwd,
        "idEstadoUsuario": usuario.idEstadoUsuario,
        "strCorreo": usuario.strCorreo,
        "strNumeroCelular": usuario.strNumeroCelular,
        "strImagen": usuario.strImagen
    })


@api_usuario_bp.route("/api/usuarios", methods=["POST"])
def api_crear_usuario():
    data = request.get_json(silent=True) or {}

    campos_requeridos = [
        "strNombreUsuario",
        "idPerfil",
        "strPwd",
        "idEstadoUsuario",
        "strCorreo",
        "strNumeroCelular"
    ]

    for campo in campos_requeridos:
        if campo not in data or data[campo] in [None, ""]:
            return jsonify({"message": f"El campo {campo} es obligatorio."}), 400

    correo_existente = Usuario.query.filter_by(strCorreo=data["strCorreo"]).first()
    if correo_existente:
        return jsonify({"message": "Ya existe un usuario con ese correo."}), 400

    nuevo_usuario = Usuario(
        strNombreUsuario=data["strNombreUsuario"].strip(),
        idPerfil=int(data["idPerfil"]),
        strPwd=data["strPwd"].strip(),
        idEstadoUsuario=int(data["idEstadoUsuario"]),
        strCorreo=data["strCorreo"].strip(),
        strNumeroCelular=str(data["strNumeroCelular"]).strip(),
        strImagen=data.get("strImagen")
    )

    db.session.add(nuevo_usuario)
    db.session.commit()

    return jsonify({
        "message": "Usuario creado correctamente.",
        "data": {
            "id": nuevo_usuario.id,
            "strNombreUsuario": nuevo_usuario.strNombreUsuario,
            "idPerfil": nuevo_usuario.idPerfil,
            "strPwd": nuevo_usuario.strPwd,
            "idEstadoUsuario": nuevo_usuario.idEstadoUsuario,
            "strCorreo": nuevo_usuario.strCorreo,
            "strNumeroCelular": nuevo_usuario.strNumeroCelular,
            "strImagen": nuevo_usuario.strImagen
        }
    }), 201


@api_usuario_bp.route("/api/usuarios/<int:id>", methods=["PUT"])
def api_actualizar_usuario(id):
    usuario = Usuario.query.get(id)

    if not usuario:
        return jsonify({"message": "Usuario no encontrado."}), 404

    data = request.get_json(silent=True) or {}

    campos_requeridos = [
        "strNombreUsuario",
        "idPerfil",
        "strPwd",
        "idEstadoUsuario",
        "strCorreo",
        "strNumeroCelular"
    ]

    for campo in campos_requeridos:
        if campo not in data or data[campo] in [None, ""]:
            return jsonify({"message": f"El campo {campo} es obligatorio."}), 400

    correo_existente = Usuario.query.filter(
        Usuario.strCorreo == data["strCorreo"],
        Usuario.id != id
    ).first()

    if correo_existente:
        return jsonify({"message": "Ya existe otro usuario con ese correo."}), 400

    usuario.strNombreUsuario = data["strNombreUsuario"].strip()
    usuario.idPerfil = int(data["idPerfil"])
    usuario.strPwd = data["strPwd"].strip()
    usuario.idEstadoUsuario = int(data["idEstadoUsuario"])
    usuario.strCorreo = data["strCorreo"].strip()
    usuario.strNumeroCelular = str(data["strNumeroCelular"]).strip()
    usuario.strImagen = data.get("strImagen")

    db.session.commit()

    return jsonify({
        "message": "Usuario actualizado correctamente.",
        "data": {
            "id": usuario.id,
            "strNombreUsuario": usuario.strNombreUsuario,
            "idPerfil": usuario.idPerfil,
            "strPwd": usuario.strPwd,
            "idEstadoUsuario": usuario.idEstadoUsuario,
            "strCorreo": usuario.strCorreo,
            "strNumeroCelular": usuario.strNumeroCelular,
            "strImagen": usuario.strImagen
        }
    })


@api_usuario_bp.route("/api/usuarios/<int:id>", methods=["DELETE"])
def api_eliminar_usuario(id):
    usuario = Usuario.query.get(id)

    if not usuario:
        return jsonify({"message": "Usuario no encontrado."}), 404

    db.session.delete(usuario)
    db.session.commit()

    return jsonify({"message": "Usuario eliminado correctamente."})