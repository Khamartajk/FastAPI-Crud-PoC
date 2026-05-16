from sqlalchemy.orm import Session
from . import models, schemas

def get_book(db: Session, book_id: int):
    return db.query(models.Book).filter(models.Book.id == book_id).first()


def list_books(db: Session, skip: int = 0, limit: int = 50):
    return db.query(models.Book).offset(skip).limit(limit).all()


def create_book(db: Session, book: schemas.BookCreate):
    db_book = models.Book(
        title=book.title,
        author=book.author,
        published_year=book.published_year,
        in_stock=book.in_stock,
    )
    db.add(db_book)
    db.commit()
    db.refresh(db_book)     #  important
    return db_book          #  important


def update_book(db: Session, db_book: models.Book, update: schemas.BookUpdate):
    update_data = update.model_dump(exclude_unset=True)
    
    if not update_data:
        return db_book  # nothing to update

    for key, value in update_data.items():
        setattr(db_book, key, value)

    db.add(db_book)     # ensure object is tracked
    db.commit()         #  MUST
    db.refresh(db_book) #  MUST

    return db_book


# ✅ DELETE BOOK
def delete_book(db: Session, db_book: models.Book):
    db.delete(db_book)
    db.commit()
    return True