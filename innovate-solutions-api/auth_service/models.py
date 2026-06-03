from flask_login import UserMixin

class User(UserMixin):
    def __init__(self, id, username):
        self.id = id
        self.username = username

    def __repr__(self):
        return f'<User {self.username}>'