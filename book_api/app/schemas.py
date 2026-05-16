
from pydantic import BaseModel, Field, conint
from typing import Optional
from typing_extensions import Annotated


class BookBase(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    author: str = Field(min_length=1, max_length=100)
    published_year: Optional[Annotated[int, Field(ge=0, le=2100)]] = None
    in_stock: bool = True

class BookCreate(BookBase):
    pass

class BookUpdate(BaseModel):
    title: Optional[str] = Field(default=None, min_length=1, max_length=200)
    author: Optional[str] = Field(default=None, min_length=1, max_length=100)
    published_year: Optional[Annotated[int, Field(ge=0, le=2100)]] = None
    in_stock: Optional[bool] = None

class Book(BookBase):
    id: int

    class Config:
        from_attributes = True  # Allow ORM to Pydantic conversion

