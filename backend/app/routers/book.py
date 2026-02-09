from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.schemas.book import bookResponse, bookCreate, bookUpdate
from app.models.models import Book


router=APIRouter()

@router.post(
    "/books/" ,
    response_model=bookResponse,
    status_code=201
)

def create_book(
    book:bookCreate,
    db:Session=Depends(get_db)
):
    new_book=Book(**book.dict())
    db.add(new_book)
    db.commit()
    db.refresh(new_book)

    return new_book

@router.get(
    "/books/",
    response_model=list[bookResponse],
    status_code=200
)
def list_book(db:Session=Depends(get_db)):
    books=db.query(Book).all()
    return books

@router.get(
    "/books/{id}",
    response_model=bookResponse,
    status_code=200
)
def get_book(
    id:int,
    db:Session=Depends(get_db)
):
    book=db.query(Book).filter(Book.id==id).first()
    if not book:
        raise HTTPException(status_code=404, detail="Book nor found")
    return book

@router.put(
    "/books/{id}",
    response_model=bookResponse,
    status_code=200
)
def update_book(
    id:int,
    book:bookUpdate,
    db:Session=Depends(get_db)
):
    existing_book=db.query(Book).filter(Book.id==id).first()
    if not existing_book:
        raise HTTPException(status_code=404,detail="Book not found")
    for key, value in book.dict(exclude_unset=True).items():
        setattr(existing_book, key, value)

    db.commit()
    db.refresh(existing_book)
    return existing_book

@router.delete(
    "/books/{id}",
    status_code=204
)

def delete_book(
    id:int,
    db:Session=Depends(get_db)
):
    book=db.query(Book).filter(Book.id==id).first()
    if not book:
        raise HTTPException(status_code=404, detail="book not found")
    
    db.delete(book)
    db.commit()


