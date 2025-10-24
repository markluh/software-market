from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Software, User
from app.schemas import SoftwareSchema
from app.services.gemini_service import generate_description

software_bp = Blueprint('software', __name__)
software_schema = SoftwareSchema()
softwares_schema = SoftwareSchema(many=True)

@software_bp.route('/', methods=['GET'])
def get_software():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    category = request.args.get('category')
    search = request.args.get('search')

    query = Software.query

    if category:
        query = query.filter_by(category=category)
    if search:
        query = query.filter(Software.name.contains(search) | Software.description.contains(search))

    softwares = query.paginate(page=page, per_page=per_page, error_out=False)
    return jsonify({
        'softwares': softwares_schema.dump(softwares.items),
        'total': softwares.total,
        'pages': softwares.pages,
        'current_page': softwares.page
    })

@software_bp.route('/<int:id>', methods=['GET'])
def get_software_by_id(id):
    software = Software.query.get_or_404(id)
    return jsonify(software_schema.dump(software))

@software_bp.route('/', methods=['POST', 'OPTIONS'])
def create_software():
    if request.method == 'OPTIONS':
        return jsonify({}), 200
    verify_jwt_in_request()
    current_user_id = get_jwt_identity()
    user = User.query.get_or_404(current_user_id)

    data = request.get_json() or {}
    name = data.get('name')
    description = data.get('description')
    price = data.get('price')
    category = data.get('category')
    image_url = data.get('imageUrl')
    keywords = data.get('keywords')

    if not name or not price or not category or not image_url:
        return jsonify({'error': 'name, price, category, and imageUrl are required'}), 400

    if description is None and keywords:
        description = generate_description(name, keywords)

    software = Software(
        name=name,
        description=description or '',
        price=price,
        category=category,
        image_url=image_url,
        seller=user
    )
    db.session.add(software)
    db.session.commit()

    return jsonify(software_schema.dump(software)), 201
