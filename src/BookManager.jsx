import React, { useState } from "react";

function BookManager() {
  
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [description, setDescription] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  
  function addBook() {
    if (!title || !author || !description) {
      alert("Please fill all fields");
      return;
    }

    const newBook = { title, author, description };
    setBooks([...books, newBook]);
    clearForm();
  }

  
  function deleteBook(index) {
    const updatedBooks = books.filter((_, i) => i !== index);
    setBooks(updatedBooks);
  }

  
  function editBook(index) {
    const book = books[index];
    setTitle(book.title);
    setAuthor(book.author);
    setDescription(book.description);
    setEditIndex(index);
  }

  
  function updateBook() {
    const updatedBook = { title, author, description };
    const updatedBooks = [...books];
    updatedBooks[editIndex] = updatedBook;
    setBooks(updatedBooks);
    setEditIndex(null);
    clearForm();
  }

  
  function clearForm() {
    setTitle("");
    setAuthor("");
    setDescription("");
  }

  return (
    <div className="book-manager">
      <div className="header">
        <h1 className="main-title">BOOK MANAGER</h1>
        <p className="subtitle">Your Personal Library Collection</p>
      </div>

      
      <div className="form-section">
        <h2 className="form-title">{editIndex === null ? "Add New Book" : "Edit Book"}</h2>
        
        <input
          type="text"
          placeholder="Enter book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter author name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <button 
          onClick={editIndex === null ? addBook : updateBook}
          className={editIndex === null ? "submit-button" : "update-button"}
        >
          {editIndex === null ? "Add Book" : "Update Book"}
        </button>
      </div>

      
      <div className="list-section">
        <h2 className="list-title">BOOK COLLECTION</h2>
        {books.length === 0 ? (
          <p className="empty-message">No books in your collection yet. Add your first book to get started.</p>
        ) : (
          <div className="book-cards">
            {books.map((book, index) => (
              <div key={index} className="book-card">
                <div className="card-content">
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-author">By {book.author}</p>
                  <p className="book-description">{book.description}</p>
                </div>

                <div className="card-buttons">
                  <button 
                    className="edit-button"
                    onClick={() => editBook(index)}
                  >
                    Edit
                  </button>
                  <button 
                    className="delete-button"
                    onClick={() => deleteBook(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default BookManager;
