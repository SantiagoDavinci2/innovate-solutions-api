from flask import Flask, jsonify
from auth_service.routes import auth_bp
from auth_service.config import Config
from werkzeug.exceptions import NotFound, Unauthorized
from flask_jwt_extended import JWTManager
import logging
from flask_cors import CORS

app = Flask(__name__)
app.config.from_object(Config)

app.config["JWT_SECRET_KEY"] = Config.JWT_SECRET_KEY
jwt = JWTManager(app)

CORS(app) # Aplica CORS a toda la aplicación Flask

logging.basicConfig(
    filename='auth_service.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)

# 🔑 JWT USER LOOKUP
@jwt.user_lookup_loader
def user_lookup_callback(_jwt_header, jwt_data):
    identity = jwt_data["sub"]
    if identity in Config.USERS:
        user = Config.USERS[identity] # <-- ¡CORREGIDO! Aquí faltaba el ']'
        return {
            "username": identity,
            "role": user.get("role", "user")
        }
    return None

# Blueprint
app.register_blueprint(auth_bp, url_prefix='/auth')

# ERRORES
@app.errorhandler(NotFound)
def not_found_error(error):
    return jsonify({'error': 'Not Found', 'message': str(error)}), 404

@app.errorhandler(Unauthorized)
def unauthorized_error(error):
    return jsonify({'error': 'Unauthorized', 'message': str(error)}), 401

@app.errorhandler(400)
def bad_request_error(error):
    return jsonify({'error': 'Bad Request', 'message': str(error)}), 400

@app.errorhandler(500)
def internal_server_error(error):
    return jsonify({'error': 'Internal Server Error', 'message': str(error)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)