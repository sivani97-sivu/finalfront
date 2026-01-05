import { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

const AdminManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState({
    title: "",
    author: "",
    ISBN: "",
    genre: "",
    publicationYear: "",
  });

  // Fetch books on mount
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/books`);
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err.response?.data || err.message);
    }
  };

  // Handle form input
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add new book
  const addBook = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Admin not logged in!");
      return;
    }

    try {
      const bookData = {
        ...form,
        publicationYear: Number(form.publicationYear),
        status: "available", // default
      };

      await axios.post(`${BASE_URL}/books`, bookData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setForm({ title: "", author: "", ISBN: "", genre: "", publicationYear: "" });
      fetchBooks();
    } catch (err) {
      alert("Failed to add book: " + (err.response?.data?.message || err.message));
    }
  };

  // Delete book
  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book permanently?")) return;
    const token = localStorage.getItem("token");
    try {
      await axios.delete(`${BASE_URL}/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBooks();
    } catch (err) {
      alert("Failed to delete book: " + (err.response?.data?.message || err.message));
    }
  };

  // Toggle rental status
  const toggleStatus = async (book) => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Admin not logged in!");
      return;
    }
    try {
      const newStatus = book.status === "available" ? "rented" : "available";
      await axios.patch(`${BASE_URL}/books/${book._id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBooks();
    } catch (err) {
      alert("Failed to update status: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-emerald-900 mb-6 text-center">
        Admin Manage Books
      </h1>

      {/* Add Book Form */}
      <form
        onSubmit={addBook}
        className="bg-white p-4 rounded shadow mb-6 space-y-3 max-w-xl mx-auto"
      >
        <h2 className="text-xl font-bold text-emerald-800">➕ Add New Book</h2>

        {["title", "author", "ISBN", "genre", "publicationYear"].map((field) => (
          <input
            key={field}
            name={field}
            value={form[field]}
            onChange={handleChange}
            placeholder={field === "publicationYear" ? "Publication Year" : field.toUpperCase()}
            className="inputBox w-full p-2 border rounded"
            required
            type={field === "publicationYear" ? "number" : "text"}
          />
        ))}

        <button className="w-full bg-green-600 text-white px-4 py-2 rounded hover:opacity-90 transition">
          Add Book
        </button>
      </form>

      {/* Existing Books */}
      <h2 className="text-2xl font-semibold mb-4 text-center">Existing Books</h2>
      {books.length === 0 ? (
        <p className="text-center text-gray-500">No books yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book) => (
            <div key={book._id} className="bg-white p-4 rounded shadow">
              <h3 className="font-bold text-lg">{book.title}</h3>
              <p>Author: {book.author}</p>
              <p>ISBN: {book.ISBN}</p>
              <p>Genre: {book.genre || "—"}</p>
              <p>Publication Year: {book.publicationYear}</p>
              <p>Status: {book.status === "rented" ? "Rented" : "Available"}</p>

              <div className="flex gap-2 mt-2">
                <button
                  onClick={() => toggleStatus(book)}
                  className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                  {book.status === "available" ? "Mark as Rented" : "Mark as Available"}
                </button>
                <button
                  onClick={() => deleteBook(book._id)}
                  className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminManageBooks;
