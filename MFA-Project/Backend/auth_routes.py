from flask import Blueprint, request, jsonify, session
from user_model import create_user, get_user_by_username, validate_password
from duo_admin import create_duo_user 

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json(silent=True) or {}
    username = data.get('username')
    password = data.get('password')
    phone = data.get('phone')

    if not all(isinstance(value, str) for value in (username, password, phone)):
        return jsonify({'error': 'Username, password, and phone are required'}), 400

    username = username.strip()
    phone = phone.strip()
    if not username or not password or not phone or len(username) > 100 or len(password) > 128:
        return jsonify({'error': 'Invalid registration details'}), 400

    if get_user_by_username(username):
        return jsonify({'error': 'Username already exists'}), 400

    # Create user in MongoDB
    create_user(username, password, phone)

    # Create user in Duo
    duo_success = create_duo_user(username, phone)
    if not duo_success:
        return jsonify({'error': 'User created in DB but failed to create Duo user'}), 500

    return jsonify({'message': 'User registered successfully'}), 201

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json(silent=True) or {}
    username = data.get('username')
    password = data.get('password')

    if not isinstance(username, str) or not isinstance(password, str) or not username or not password:
        return jsonify({'error': 'Username and password are required'}), 400

    username = username.strip()

    user = get_user_by_username(username)
    if not user or not validate_password(password, user['password']):
        return jsonify({'error': 'Invalid username or password'}), 401

    session.clear()
    session['pending_username'] = username
    session['mfa_verified'] = False

    return jsonify({'message': 'Login successful, proceed to verify SMS'}), 200
