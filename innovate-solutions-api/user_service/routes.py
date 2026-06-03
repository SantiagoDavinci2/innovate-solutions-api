from flask import Blueprint, request, jsonify
from user_service.models import UserProfile
from flask_jwt_extended import jwt_required, get_jwt_identity, get_jwt
import logging
from functools import wraps

user_bp = Blueprint('user', __name__)

def role_required(required_role):
    def wrapper(fn):
        @wraps(fn)
        @jwt_required()
        def decorator(*args, **kwargs):
            claims = get_jwt()
            user_role = claims.get('role')

            if user_role != required_role:
                return jsonify({'message': 'Role access denied'}), 403

            return fn(*args, **kwargs)
        return decorator
    return wrapper


# ✅ POST /users
@user_bp.route('', methods=['POST'])
def create_user():
    data = request.get_json()

    username = data.get('username')
    email = data.get('email')
    name = data.get('name')
    role = data.get('role', 'user')

    if not all([username, email, name]):
        return jsonify({'error': 'Missing username, email or name'}), 400

    new_user = UserProfile.create_user(username, email, name, role)
    if new_user:
        return jsonify(new_user), 201

    return jsonify({'error': 'User already exists'}), 409


# ✅ GET /users (admin)
@user_bp.route('', methods=['GET'])
@role_required('admin')
def get_all_users():
    users = UserProfile.get_all_users()
    return jsonify(users), 200


# ✅ GET /users/<username>
@user_bp.route('/<string:username>', methods=['GET'])
@jwt_required()
def get_user(username):
    current_user = get_jwt_identity()
    role = get_jwt().get('role')

    if current_user != username and role != 'admin':
        return jsonify({'message': 'Access denied'}), 403

    user = UserProfile.get_user_by_username(username)
    if user:
        return jsonify(user), 200

    return jsonify({'error': 'User not found'}), 404


# ✅ PUT /users/<username>
@user_bp.route('/<string:username>', methods=['PUT'])
@jwt_required()
def update_user(username):
    current_user = get_jwt_identity()
    role = get_jwt().get('role')

    if current_user != username and role != 'admin':
        return jsonify({'message': 'Access denied'}), 403

    data = request.get_json()
    updated = UserProfile.update_user(
        username,
        data.get('email'),
        data.get('name'),
        data.get('role') if role == 'admin' else None
    )

    if updated:
        return jsonify(updated), 200

    return jsonify({'error': 'User not found'}), 404


# ✅ DELETE /users/<username>
@user_bp.route('/<string:username>', methods=['DELETE'])
@role_required('admin')
def delete_user(username):
    if UserProfile.delete_user(username):
        return jsonify({'message': 'User deleted'}), 200

    return jsonify({'error': 'User not found'}), 404
