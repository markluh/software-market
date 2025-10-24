from flask import Blueprint, request, jsonify
from app.models import NewsArticle
from app.schemas import NewsArticleSchema

news_bp = Blueprint('news', __name__)
news_schema = NewsArticleSchema()
newss_schema = NewsArticleSchema(many=True)

@news_bp.route('/', methods=['GET'])
def get_news():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)

    articles = NewsArticle.query.paginate(page=page, per_page=per_page, error_out=False)
    return jsonify({
        'articles': newss_schema.dump(articles.items),
        'total': articles.total,
        'pages': articles.pages,
        'current_page': articles.page
    })

@news_bp.route('/<int:id>', methods=['GET'])
def get_news_by_id(id):
    article = NewsArticle.query.get_or_404(id)
    return jsonify(news_schema.dump(article))
