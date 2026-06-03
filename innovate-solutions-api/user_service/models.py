# Este módulo contendrá la lógica del modelo de datos para los usuarios
# Por ahora, usaremos un diccionario simple en memoria para simular una base de datos.
# En un escenario real, aquí se conectarían a una base de datos (SQLAlchemy, Peewee, etc.).

USERS_DB = {
    # Ejemplo de usuario inicial, coincidiendo con el rol 'admin' de auth_service
    'admin': {
        'username': 'admin',
        'email': 'admin@example.com',
        'name': 'Administrator',
        'role': 'admin'
    },
    'empleado1': {
        'username': 'empleado1',
        'email': 'empleado1@example.com',
        'name': 'Empleado Uno',
        'role': 'employee'
    },
    'ghian': {
        'username': 'ghian',
        'email': 'ghian@example.com',
        'name': 'Ghian User',
        'role': 'admin'
    },
    'usuario_normal': {
        'username': 'usuario_normal',
        'email': 'normal@example.com',
        'name': 'Usuario Normal',
        'role': 'user'
    }
}

class UserProfile:
    def __init__(self, username, email, name, role='user'):
        self.username = username
        self.email = email
        self.name = name
        self.role = role

    def to_dict(self):
        return {
            'username': self.username,
            'email': self.email,
            'name': self.name,
            'role': self.role
        }

    @staticmethod
    def get_all_users():
        return [UserProfile(**data).to_dict() for data in USERS_DB.values()]

    @staticmethod
    def get_user_by_username(username):
        user_data = USERS_DB.get(username)
        if user_data:
            return UserProfile(**user_data).to_dict()
        return None

    @staticmethod
    def create_user(username, email, name, role='user'):
        if username in USERS_DB:
            return None # El usuario ya existe
        USERS_DB[username] = {'username': username, 'email': email, 'name': name, 'role': role}
        return UserProfile(username, email, name, role).to_dict()

    @staticmethod
    def update_user(username, email=None, name=None, role=None):
        user_data = USERS_DB.get(username)
        if user_data:
            if email:
                user_data['email'] = email # <-- ¡CORREGIDO! Faltaba el ']'
            if name:
                user_data['name'] = name
            if role:
                user_data['role'] = role
            return UserProfile(**user_data).to_dict()
        return None

    @staticmethod
    def delete_user(username):
        if username in USERS_DB:
            del USERS_DB[username] # <-- ¡CORREGIDO! Asegurando el cierre de la llave
            return True
        return False