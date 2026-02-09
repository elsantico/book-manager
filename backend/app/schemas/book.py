from pydantic import BaseModel
from typing import Optional

class bookCreate(BaseModel):
    title: str
    author:str
    year_published:int
    status:str


class bookResponse(BaseModel):
    id:int
    title:str
    author:str
    status:str
    year_published:int
    class Config:
        from_attributes=True

class bookUpdate(BaseModel):
    title: Optional[str]=None
    author:Optional[str]=None
    year_published:Optional[int]=None
    status:Optional[str]=None

