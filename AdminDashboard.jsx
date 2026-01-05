import React, { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    ISBN: "",
    genre: "",
    publicationYear: "",
  });

  // ================== Fetch users & books ==================
  useEffect(() => {
    fetchUsers();
    fetchBooks();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${BASE_URL}/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Users fetch failed:", err.response?.data || err.message);
    }
  };

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/books`);
      setBooks(res.data);
    } catch (err) {
      console.error("Books fetch failed:", err.response?.data || err.message);
    }
  };

  // ================== User Actions ==================
  const toggleBlockUser = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.patch(`${BASE_URL}/admin/users/${id}/block`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      alert("Failed to update user");
    }
  };

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${BASE_URL}/admin/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchUsers();
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  // ================== Book Actions ==================
  const addBook = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Admin not logged in!");
      return;
    }

    try {
      const bookData = {
        ...newBook,
        publicationYear: Number(newBook.publicationYear),
        status: "available",
      };

      await axios.post(`${BASE_URL}/books`, bookData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setNewBook({ title: "", author: "", ISBN: "", genre: "", publicationYear: "" });
      fetchBooks();
    } catch (err) {
      alert("Failed to add book: " + (err.response?.data?.message || err.message));
    }
  };

  const deleteBook = async (id) => {
    if (!window.confirm("Delete this book permanently?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${BASE_URL}/books/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBooks();
    } catch (err) {
      alert("Failed to delete book: " + (err.response?.data?.message || err.message));
    }
  };

  const toggleBookStatus = async (book) => {
    const token = localStorage.getItem("token");
    try {
      const newStatus = book.status === "available" ? "rented" : "available";
      await axios.patch(`${BASE_URL}/books/${book._id}/status`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchBooks();
    } catch (err) {
      alert("Failed to update book status: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-900 text-white">
      <h1 className="text-4xl font-bold mb-6 text-center">📚 Admin Dashboard</h1>

      {/* ================= Users ================= */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">👥 Users</h2>
        {users.length === 0 ? (
          <p className="text-gray-400">No users found</p>
        ) : (
          <table className="w-full border border-gray-700">
            <thead>
              <tr className="bg-gray-800">
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Status</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} className="border-t border-gray-700 hover:bg-gray-800/50">
                  <td className="p-3">{u.name}</td>
                  <td className="p-3">{u.email}</td>
                  <td className="p-3">{u.blocked ? "🚫 Blocked" : "✅ Active"}</td>
                  <td className="p-3 flex gap-2">
                    <button
                      onClick={() => toggleBlockUser(u._id)}
                      className={`px-3 py-1 rounded ${u.blocked ? "bg-green-600" : "bg-yellow-500"} hover:opacity-90 transition`}
                    >
                      {u.blocked ? "Unblock" : "Block"}
                    </button>
                    <button
                      onClick={() => deleteUser(u._id)}
                      className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* ================= Books ================= */}
      <div className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">📚 Books</h2>
        {books.length === 0 ? (
          <p className="text-gray-400">No books found</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {books.map((book) => (
              <div key={book._id} className="bg-gray-800 p-4 rounded shadow">
                <h3 className="font-bold text-lg">{book.title}</h3>
                <p>Author: {book.author}</p>
                <p>ISBN: {book.ISBN}</p>
                <p>Genre: {book.genre || "—"}</p>
                <p>Publication Year: {book.publicationYear}</p>
                <p>Status: {book.status === "available" ? "Available" : "Rented"}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => toggleBookStatus(book)}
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

      {/* ================= Add Book Form ================= */}
      <div className="max-w-xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">➕ Add Book</h2>
        <form
          onSubmit={addBook}
          className="bg-gray-800 p-4 rounded shadow space-y-3"
        >
          {["title", "author", "ISBN", "genre", "publicationYear"].map((field) => (
            <input
              key={field}
              name={field}
              value={newBook[field]}
              onChange={(e) => setNewBook({ ...newBook, [field]: e.target.value })}
              placeholder={field === "publicationYear" ? "Publication Year" : field.toUpperCase()}
              className="inputBox w-full p-2 border rounded text-black"
              required
              type={field === "publicationYear" ? "number" : "text"}
            />
          ))}
          <button className="w-full bg-green-600 text-white px-4 py-2 rounded hover:opacity-90 transition">
            Add Book
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;
