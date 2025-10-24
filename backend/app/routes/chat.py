from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app.services.gemini_service import generate_description

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('/', methods=['POST'])
@jwt_required()
def chat():
    data = request.get_json() or {}
    message = data.get('message')

    if not message:
        return jsonify({'error': 'message is required'}), 400

    # Simple AI chat using Gemini for responses
    try:
        # Use generate_description as a base, but adapt for chat
        response = generate_description("Chat Response", message)
        return jsonify({'response': response})
    except Exception as e:
        return jsonify({'error': str(e)}), 500
