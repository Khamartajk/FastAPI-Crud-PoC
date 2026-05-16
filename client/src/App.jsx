import { useEffect, useState } from "react";
import "./App.css";

import {
  getBooks,
  createBook,
  updateBook as updateBookService,
  deleteBook as deleteBookService,
} from "./services/bookService";

function App() {
  const [books, setBooks] = useState([]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [publishedYear, setPublishedYear] = useState(0);
  const [inStock, setInStock] = useState(true);

  const [selectedBookId, setSelectedBookId] = useState(null);

  useEffect(() => {
    fetchBooks();
  }, []);

  // ✅ GET ALL BOOKS
  const fetchBooks = async () => {
    try {
      const data = await getBooks();
      setBooks(data);
    } catch (error) {
      console.error("Error fetching books:", error);
    }
  };

  // ✅ CREATE BOOK (UNCHANGED FLOW)
  const addBook = async () => {
    const bookData = {
      title,
      author,
      published_year: publishedYear,
      in_stock: inStock,
    };

    try {
      const newBook = await createBook(bookData);
      setBooks((prev) => [...prev, newBook]);
      resetForm();
    } catch (error) {
      console.error("Error adding book:", error);
    }
  };

  // ✅ UPDATE BOOK (UNCHANGED FLOW)
  const updateBook = async () => {
    if (!selectedBookId) {
      alert("Select a book to update!");
      return;
    }

    const updatedData = {
      title,
      author,
      published_year: publishedYear,
      in_stock: inStock,
    };

    try {
      const updatedBook = await updateBookService(
        selectedBookId,
        updatedData
      );

      setBooks((prev) =>
        prev.map((book) =>
          book.id === selectedBookId ? updatedBook : book
        )
      );

      resetForm();
    } catch (error) {
      console.error("Error updating book:", error);
    }
  };

  // ✅ DELETE BOOK (UNCHANGED FLOW)
  const deleteBook = async (id) => {
    try {
      await deleteBookService(id);
      setBooks((prev) => prev.filter((book) => book.id !== id));
    } catch (error) {
      console.error("Error deleting book:", error);
    }
  };

  // ✅ RESET FORM
  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setPublishedYear(0);
    setInStock(true);
    setSelectedBookId(null);
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>📚 Book Website</h1>

      <div>
        <input
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />
        <br /><br />

        <input
          type="number"
          placeholder="Published Year"
          value={publishedYear}
          onChange={(e) => setPublishedYear(Number(e.target.value))}
        />
        <br /><br />

        <label>
          In Stock:
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            style={{ marginLeft: 5 }}
          />
        </label>

        <br /><br />

        <button onClick={updateBook}>Update Book</button>
        <button onClick={addBook} style={{ marginLeft: 10 }}>
          Add Book
        </button>
      </div>

      <h2>Book List</h2>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Author</th>
            <th>Published Year</th>
            <th>In Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.map((book) => (
            <tr key={book.id}>
              <td>{book.id}</td>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.published_year}</td>
              <td>{book.in_stock ? "Yes" : "No"}</td>
              <td>
                <button
                  onClick={() => {
                    setSelectedBookId(book.id);
                    setTitle(book.title);
                    setAuthor(book.author);
                    setPublishedYear(book.published_year);
                    setInStock(book.in_stock);
                  }}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteBook(book.id)}
                  style={{ marginLeft: 5 }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
