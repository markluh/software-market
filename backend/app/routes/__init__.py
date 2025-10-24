from flask import Blueprint
from .auth import auth_bp
from .software import software_bp
from .users import users_bp
from .checkout import checkout_bp
from .news import news_bp
from .ai import ai_bp
from .chat import chat_bp

bp = Blueprint('api', __name__, url_prefix='/api')

bp.register_blueprint(auth_bp, url_prefix='/auth')
bp.register_blueprint(software_bp, url_prefix='/software')
bp.register_blueprint(users_bp, url_prefix='/users')
bp.register_blueprint(checkout_bp, url_prefix='/checkout')
bp.register_blueprint(news_bp, url_prefix='/news')
bp.register_blueprint(ai_bp, url_prefix='/ai')
bp.register_blueprint(chat_bp, url_prefix='/chat')
