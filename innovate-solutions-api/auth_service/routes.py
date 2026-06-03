from flask import Blueprint, request, jsonify
from flask_bcrypt import Bcrypt
from auth_service.config import Config
from auth_service.models import User # Asegúrate de que User sea compatible o ajusta si es necesario
import logging
import requests
import os
# Importaciones necesarias de Flask-JWT-Extended
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity, get_jwt
from flask_cors import CORS # Importar CORS

auth_bp = Blueprint('auth', __name__)
bcrypt = Bcrypt()

# URL del user_service, obtenida de variables de entorno o un valor por defecto
USER_SERVICE_URL = os.environ.get('USER_SERVICE_URL', 'http://localhost:5001')

# =========================
# RUTA RAÍZ
# =========================
@auth_bp.route('/', methods=['GET'])
def api_root():
    return jsonify({"message": "Welcome to the Auth API!"}), 200

# =========================
# REGISTRO
# =========================
@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    email = data.get('email')
    name = data.get('name')
    password = data.get('password')
    role = data.get('role', 'user')

    if not all([username, email, name, password]):
        logging.warning('Register Failed: Missing required fields')
        return jsonify({'error': 'Please fill in all fields.'}), 400

    if username in Config.USERS:
        logging.warning('Register Failed: Username already exists')
        return jsonify({'error': 'Username already exists'}), 409

    hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
    Config.USERS[username] = {
        'password': hashed_password,
        'role': role
    }
    logging.info(f'User {username} registered with role {role} in Auth Service.')

    try:
        user_data_for_service = {
            'username': username,
            'email': email,
            'name': name,
            'role': role
        }
        print(f"DEBUG: Auth Service calling User Service with: {user_data_for_service}") # <-- ¡NUEVA LÍNEA DE DEBUG!
        response = requests.post(
            f'{USER_SERVICE_URL}/users',
            json=user_data_for_service
        )
        response.raise_for_status()
        print(f"DEBUG: User Service responded with status: {response.status_code}") # <-- ¡NUEVA LÍNEA DE DEBUG!
        logging.info(f'User {username} profile created in User Service.')
    except requests.exceptions.RequestException as e:
        logging.error(f'Error creating user in User Service: {e}')
        print(f"DEBUG: Error from User Service call: {e}") # <-- ¡NUEVA LÍNEA DE DEBUG!
        # Si falla la creación en user_service, deshacemos el registro en auth_service
        del Config.USERS[username]
        return jsonify({
            'error': 'Registration failed: could not create user profile in User Service'
        }), 500

    return jsonify({'message': 'User registered successfully'}), 201

# =========================
# LOGIN
# =========================
@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        logging.warning('Login Failed: Missing username or password')
        return jsonify({'error': 'Missing username or password'}), 400

    user_data = Config.USERS.get(username)
    if not user_data:
        logging.warning('Login Failed: Invalid username')
        return jsonify({'error': 'Invalid credentials'}), 401

    if not bcrypt.check_password_hash(user_data['password'], password):
        logging.warning('Login Failed: Invalid password')
        return jsonify({'error': 'Invalid credentials'}), 401

    access_token = create_access_token(
        identity=username,
        additional_claims={'role': user_data['role']}
    )
    logging.info(f'User {username} logged in successfully')
    return jsonify({'access_token': access_token}), 200

# =========================
# LOGOUT
# =========================
@auth_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    current_user = get_jwt_identity()
    logging.info(f'User {current_user} logged out')
    return jsonify({'message': 'Logout successful (client should discard token)'}), 200

# =========================
# RUTA PROTEGIDA
# =========================
@auth_bp.route('/protected', methods=['GET'])
@jwt_required()
def protected():
    current_user = get_jwt_identity()
    claims = get_jwt()
    role = claims.get('role', 'unknown')
    user_details = {}
    try:
        # Reenviamos la cabecera de Authorization con el JWT del usuario actual
        headers = {'Authorization': request.headers.get('Authorization')}
        response = requests.get(
            f'{USER_SERVICE_URL}/users/{current_user}',
            headers=headers
        )
        response.raise_for_status()
        user_details = response.json()
    except requests.exceptions.RequestException as e:
        logging.error(f'User service error: {e}')
        user_details = {
            'error': 'Could not retrieve user details'
        }
    return jsonify({
        'message': f'Hello {current_user}, your role is {role}',
        'user_details': user_details
    }), 200

# =========================
# MANEJO DE ERRORES
# =========================
@auth_bp.app_errorhandler(404)
def not_found_error(error):
    return jsonify({
        'error': 'Not Found',
        'message': str(error)
    }), 404

@auth_bp.app_errorhandler(400)
def bad_request_error(error):
    return jsonify({
        'error': 'Bad Request',
        'message': str(error)
    }), 400

@auth_bp.app_errorhandler(401)
def unauthorized_error(error):
    return jsonify({
        'error': 'Unauthorized',
        'message': 'Authentication required or invalid credentials'
    }), 401

@auth_bp.app_errorhandler(500)
def internal_server_error(error):
    return jsonify({
        'error': 'Internal Server Error',
        'message': str(error)
    }), 500