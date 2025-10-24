from flask import Blueprint, request, jsonify, current_app
from app import db
from app.models import User
from app.schemas import UserSchema
from flask_jwt_extended import create_access_token
from datetime import datetime, timedelta
import secrets

auth_bp = Blueprint('auth', __name__)
user_schema = UserSchema()

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json() or {}
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')

    if not name or not email or not password:
        return jsonify({'error': 'name, email and password are required'}), 400

    if User.query.filter((User.name == name) | (User.email == email)).first():
        return jsonify({'error': 'User with that name or email already exists'}), 400

    user = User(name=name, email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    access_token = create_access_token(identity=str(user.id))
    return jsonify({'access_token': access_token, 'user': user_schema.dump(user)})

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json() or {}
    name = data.get('name')
    password = data.get('password')

    if not name or not password:
        return jsonify({'error': 'name and password are required'}), 400

    user = User.query.filter_by(name=name).first()
    if user and user.check_password(password):
        access_token = create_access_token(identity=str(user.id))
        return jsonify({'access_token': access_token, 'user': user_schema.dump(user)})
    else:
        return jsonify({'error': 'Invalid credentials'}), 401
