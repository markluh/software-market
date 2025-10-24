from app import ma
from marshmallow import fields
from marshmallow_sqlalchemy import SQLAlchemyAutoSchema
from app.models import User, Software, NewsArticle, Transaction




class UserSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = User
        load_instance = True
        include_relationships = True
        exclude = ('password_hash', 'reset_token', 'reset_token_expiry')




class SoftwareSchema(SQLAlchemyAutoSchema):
    seller = fields.Nested(UserSchema, only=('id', 'name', 'email'))

    class Meta:
        model = Software
        load_instance = True
        include_fk = True




class TransactionSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = Transaction
        load_instance = True




class NewsArticleSchema(SQLAlchemyAutoSchema):
    class Meta:
        model = NewsArticle
        load_instance = True
