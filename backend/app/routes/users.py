from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity, verify_jwt_in_request
from app import db
from app.models import User, Software, CartItem, Transaction
from app.schemas import UserSchema, SoftwareSchema, TransactionSchema

users_bp = Blueprint('users', __name__)
user_schema = UserSchema()
softwares_schema = SoftwareSchema(many=True)

@users_bp.route('/<int:id>', methods=['GET'])
def get_user(id):
    user = User.query.get_or_404(id)
    return jsonify(user_schema.dump(user))

@users_bp.route('/<int:id>/listings', methods=['GET'])
def get_user_listings(id):
    user = User.query.get_or_404(id)
    listings = user.listings.all()
    return jsonify(softwares_schema.dump(listings))

@users_bp.route('/profile', methods=['GET', 'OPTIONS'])
@jwt_required()
def get_profile():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)
    return jsonify(user_schema.dump(user))

@users_bp.route('/cart', methods=['POST', 'OPTIONS'])
@jwt_required()
def add_to_cart():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    data = request.get_json() or {}
    software_id = data.get('software_id')

    if not software_id:
        return jsonify({'error': 'software_id is required'}), 400

    software = Software.query.get_or_404(software_id)
    cart_item = CartItem.query.filter_by(user_id=current_user_id, software_id=software_id).first()
    if cart_item:
        return jsonify({'error': 'Software already in cart'}), 400

    cart_item = CartItem(user_id=current_user_id, software_id=software_id)
    db.session.add(cart_item)
    db.session.commit()

    return jsonify({'message': 'Added to cart'})

@users_bp.route('/cart', methods=['GET', 'OPTIONS'])
@jwt_required()
def get_cart():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)
    cart_items = user.cart_items.all()
    softwares = [item.software for item in cart_items]
    return jsonify(softwares_schema.dump(softwares))

@users_bp.route('/cart', methods=['DELETE', 'OPTIONS'])
@jwt_required()
def clear_cart():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    CartItem.query.filter_by(user_id=current_user_id).delete()
    db.session.commit()
    return jsonify({'message': 'Cart cleared'})

@users_bp.route('/profile', methods=['PUT', 'OPTIONS'])
@jwt_required()
def update_profile():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)
    data = request.get_json() or {}

    name = data.get('name')
    email = data.get('email')

    if name:
        user.name = name
    if email:
        user.email = email

    db.session.commit()
    return jsonify(user_schema.dump(user))

@users_bp.route('/wallet', methods=['GET', 'OPTIONS'])
@jwt_required()
def get_wallet():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)
    transactions = Transaction.query.filter_by(user_id=current_user_id).order_by(Transaction.date.desc()).all()
    transaction_schema = TransactionSchema(many=True)
    return jsonify({
        'balance': user.wallet_balance,
        'transactions': transaction_schema.dump(transactions)
    })

@users_bp.route('/wallet/deposit', methods=['POST', 'OPTIONS'])
@jwt_required()
def deposit():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)
    data = request.get_json() or {}
    amount = data.get('amount')

    if not amount or amount <= 0:
        return jsonify({'error': 'Valid amount is required'}), 400

    user.wallet_balance += amount
    transaction = Transaction(user_id=current_user_id, amount=amount, type='deposit', description='Deposit to wallet')
    db.session.add(transaction)
    db.session.commit()

    return jsonify({'message': 'Deposit successful', 'balance': user.wallet_balance})

@users_bp.route('/wallet/withdraw', methods=['POST', 'OPTIONS'])
@jwt_required()
def withdraw():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)
    data = request.get_json() or {}
    amount = data.get('amount')

    if not amount or amount <= 0:
        return jsonify({'error': 'Valid amount is required'}), 400

    if user.wallet_balance < amount:
        return jsonify({'error': 'Insufficient balance'}), 400

    user.wallet_balance -= amount
    transaction = Transaction(user_id=current_user_id, amount=-amount, type='withdraw', description='Withdrawal from wallet')
    db.session.add(transaction)
    db.session.commit()

    return jsonify({'message': 'Withdrawal successful', 'balance': user.wallet_balance})
