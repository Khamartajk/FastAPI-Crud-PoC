from sqlalchemy import Column, Integer, String, Boolean
from .database import Base

class Book(Base):
    __tablename__ = "books"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False, index=True)
    author = Column(String, nullable=False, index=True)
    published_year = Column(Integer, nullable=True)
    in_stock = Column(Boolean, default=True)

