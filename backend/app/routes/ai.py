from flask import Blueprint, request, jsonify
from app.services.gemini_service import generate_description

ai_bp = Blueprint('ai', __name__)

@ai_bp.route('/generate-description/', methods=['POST', 'OPTIONS'])
def generate_ai_description():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    data = request.get_json() or {}
    software_name = data.get('softwareName')
    keywords = data.get('keywords')

    if not software_name:
        return jsonify({'error': 'softwareName is required'}), 400

    try:
        description = generate_description(software_name, keywords)
        return jsonify({'description': description})
    except Exception as e:
        return jsonify({'error': str(e)}), 500
