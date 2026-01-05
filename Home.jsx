import React from "react";
import { Link } from "react-router-dom";
import booksData from "../utils/Book";

const Home = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const rentals = JSON.parse(localStorage.getItem("rentals")) || [];

  if (!user) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-100">
        <p className="text-red-500 text-xl">No user logged in</p>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')"
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative">
        {/* HERO SECTION */}
        <section
          className="relative h-96 flex items-center justify-center bg-cover bg-center"
          style={{ backgroundImage: "url('/images/backgrounds/library-modern.jpg')" }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
          <div className="relative z-10 text-center px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 drop-shadow-lg">
              Welcome, {user.name}!
            </h1>
            <p className="text-lg md:text-xl text-gray-200 drop-shadow">
              Browse our collection of trending books
            </p>
          </div>
        </section>

        {/* BOOKS GRID */}
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-semibold text-white mb-8 text-center drop-shadow-lg">
            Explore Books
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {booksData.map((book) => {
              const isRented = rentals.includes(book.id);
              return (
                <div
                  key={book.id}
                  className="bg-white/90 backdrop-blur-sm rounded-xl shadow-md hover:shadow-xl transition transform hover:scale-105 overflow-hidden"
                >
                  <div className="h-64 w-full overflow-hidden">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-full h-full object-cover hover:scale-110 transition duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800">{book.title}</h3>
                    <p className="text-gray-600">{book.author}</p>
                    <p
                      className={`mt-2 font-bold ${
                        isRented ? "text-red-500" : "text-green-500"
                      }`}
                    >
                      {isRented ? "Rented" : "Available"}
                    </p>
                    <div className="mt-4 flex gap-2">
                      <Link
                        to={`/books/${book.id}`}
                        className="flex-1 text-center bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition"
                      >
                        View
                      </Link>
                      <button
                        className="flex-1 text-center bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-md transition"
                        disabled={isRented}
                      >
                        {isRented ? "Rented" : "Rent"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;