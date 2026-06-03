from flask_bcrypt import generate_password_hash # Importar para hashear contraseñas

class Config:
    SECRET_KEY = 'santicapo' # Puedes mantener este valor si te gusta
    JWT_SECRET_KEY = 'santicapo2' # Mantenemos este valor para que coincida con user_service/app.py

    USERS = {
        'admin': {'password': generate_password_hash('admin123').decode('utf-8'), 'role': 'admin'},
        'empleado1': {'password': generate_password_hash('emp123').decode('utf-8'), 'role': 'employee'},
        'ghian': {'password': generate_password_hash('ghian').decode('utf-8'), 'role': 'admin'},
        'usuario_normal': {'password': generate_password_hash('pass').decode('utf-8'), 'role': 'user'}
    }

# NOTA: Después de ejecutar esto una vez y que las contraseñas se hasheen,
# podrías opcionalmente eliminar la importación de generate_password_hash
# y los llamados a generate_password_hash si solo quieres las contraseñas hasheadas fijas.
# Pero para la primera ejecución, es necesario.