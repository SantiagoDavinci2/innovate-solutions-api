from flask import Flask, jsonify
from flask_jwt_extended import JWTManager
import logging
import os
from flask_cors import CORS

app = Flask(__name__)

# Configuración JWT (debería ser la misma que en auth_service o compartida)
app.config["JWT_SECRET_KEY"] = os.environ.get("JWT_SECRET_KEY", "santicapo2") # Asegúrate de que sea "santicapo2"
jwt = JWTManager(app)

CORS(app) # Aplica CORS a toda la aplicación Flask

logging.basicConfig(filename='user_service.log', level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

# Importar y registrar el blueprint de user_routes una vez que lo hayamos creado
from user_service.routes import user_bp
app.register_blueprint(user_bp, url_prefix='/users') # Añadimos el prefijo aquí también

# Manejo de errores globales (puedes añadir más si es necesario)
@app.errorhandler(404)
def not_found_error(error):
    logging.error(f'Not Found: {error}')
    return jsonify({'error': 'Not Found', 'message': 'The requested URL was not found on the server.'}), 404

@app.errorhandler(500)
def internal_server_error(error):
    logging.error(f'Internal Server Error: {error}')
    return jsonify({'error': 'Internal Server Error', 'message': 'Something went wrong on the server.'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5001) # user_service se ejecutará en el puerto 5001