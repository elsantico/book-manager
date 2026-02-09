from sqlalchemy import Column, String, Integer, DateTime, ForeignKey
from app.database import Base
from datetime import datetime

class Book(Base):
    __tablename__="books"

    id = Column(Integer, primary_key=True, index=True)
    author = Column(String(100), nullable=False)
    title=  Column(String(100), nullable=False)
    year_published =Column(Integer, nullable=False)
    status =Column(String(100), nullable=False)
    create_all = Column(DateTime, default=datetime.utcnow)
    update_all=Column(DateTime, default=datetime.utcnow)

## user_id=Column(
##        Integer,
##      ForeignKey("users.id", ondelete="CASCADE"),
##         nullable=False
##     )

    