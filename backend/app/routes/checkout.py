from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import CartItem, Software, User, Transaction

checkout_bp = Blueprint('checkout', __name__)

@checkout_bp.route('/', methods=['POST'])
@jwt_required()
def checkout():
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)

    data = request.get_json() or {}
    payment_method = data.get('paymentMethod')

    if not payment_method:
        return jsonify({'error': 'paymentMethod is required'}), 400

    cart_items = user.cart_items.all()
    if not cart_items:
        return jsonify({'error': 'Cart is empty'}), 400

    total = sum(item.software.price for item in cart_items)

    # Check if user has enough balance for wallet payment
    if payment_method == 'SoftMarket Wallet':
        if user.wallet_balance < total:
            return jsonify({'error': 'Insufficient wallet balance'}), 400
        user.wallet_balance -= total
        # Record transaction
        transaction = Transaction(
            user_id=current_user_id,
            type='purchase',
            amount=-total,
            description=f'Purchase of {len(cart_items)} software items'
        )
        db.session.add(transaction)
    # For other payment methods, simulate success

    # Clear cart after successful checkout
    for item in cart_items:
        db.session.delete(item)
    db.session.commit()

    return jsonify({
        'message': 'Checkout successful',
        'total': total,
        'payment_method': payment_method
    })
