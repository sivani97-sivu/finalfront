import { useParams } from "react-router-dom";
import { useState } from "react";
import Book from "../utils/Book";

const BookDetails = () => {
  const { id } = useParams();
  const book = Book.find((b) => b.id === Number(id));

  const [likes, setLikes] = useState(JSON.parse(localStorage.getItem("likes")) || []);
  const [rentals, setRentals] = useState(JSON.parse(localStorage.getItem("rentals")) || []);
  const [rentalDuration, setRentalDuration] = useState(7); // Default 7 days

  // Comment box states
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState(JSON.parse(localStorage.getItem(`comments_${book?.id}`)) || []);

  if (!book) return <div className="text-center mt-10 text-white">Book not found</div>;

  const isLiked = likes.includes(book.id);
  const isRented = rentals.find(r => r.id === book.id);

  const handleLike = () => {
    const updated = isLiked ? likes.filter((x) => x !== book.id) : [...likes, book.id];
    setLikes(updated);
    localStorage.setItem("likes", JSON.stringify(updated));
  };

  const handleRent = () => {
    if (!isRented) {
      const rentalInfo = {
        id: book.id,
        title: book.title,
        dateRented: new Date().toISOString().split('T')[0],
        dueDate: new Date(Date.now() + rentalDuration * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        duration: rentalDuration,
        returned: false
      };
      
      const updated = [...rentals, rentalInfo];
      setRentals(updated);
      localStorage.setItem("rentals", JSON.stringify(updated));
      alert(`Book rented successfully! Due date: ${rentalInfo.dueDate}`);
    }
  };

  const handleReturn = () => {
    if (isRented) {
      const updated = rentals.filter(r => r.id !== book.id);
      setRentals(updated);
      localStorage.setItem("rentals", JSON.stringify(updated));
      alert("Book returned successfully!");
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`Check out this book: ${book.title} by ${book.author}`);
    alert("Book link copied!");
  };

  const handleAddComment = () => {
    if (comment.trim() === "") return;
    const updated = [...comments, comment.trim()];
    setComments(updated);
    localStorage.setItem(`comments_${book.id}`, JSON.stringify(updated));
    setComment("");
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed flex justify-center items-center py-12 px-4"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')"
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60"></div>
      
      <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden animate-fadeIn">
        <div className="flex flex-col lg:flex-row">
          {/* Book Image */}
          <div className="lg:w-2/5 h-96 lg:h-auto overflow-hidden">
            <img 
              src={book.image} 
              alt={book.title} 
              className="w-full h-full object-cover hover:scale-105 transition duration-500" 
            />
          </div>

          {/* Book Details */}
          <div className="lg:w-3/5 p-8 text-white">
            <h1 className="text-4xl font-bold mb-2 text-white drop-shadow-lg">{book.title}</h1>
            <p className="text-xl text-gray-200 mb-4">by {book.author}</p>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">Year Published</p>
                <p className="text-lg font-semibold">{book.year}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">Genre</p>
                <p className="text-lg font-semibold">{book.genre}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">ISBN</p>
                <p className="text-lg font-semibold">{book.isbn}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">Pages</p>
                <p className="text-lg font-semibold">{book.pages || "N/A"}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Description</h3>
              <p className="text-gray-200 leading-relaxed">
                {book.description || "No description available for this book."}
              </p>
            </div>

            {/* Rental Status */}
            <div className="mb-6">
              <div className={`inline-flex items-center px-4 py-2 rounded-full ${
                isRented ? 'bg-red-500/30 border border-red-400' : 'bg-emerald-500/30 border border-emerald-400'
              }`}>
                <span className={`w-2 h-2 rounded-full mr-2 ${isRented ? 'bg-red-400' : 'bg-emerald-400'}`}></span>
                <span className="font-semibold">
                  {isRented ? `Rented - Due: ${isRented.dueDate}` : "Available for Rent"}
                </span>
              </div>
            </div>

            {/* Rental Duration Selector */}
            {!isRented && (
              <div className="mb-6">
                <label className="block text-gray-200 mb-2">Rental Duration</label>
                <div className="flex gap-2">
                  {[7, 14, 30].map(days => (
                    <button
                      key={days}
                      onClick={() => setRentalDuration(days)}
                      className={`px-4 py-2 rounded-lg ${
                        rentalDuration === days 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-white/20 text-gray-200 hover:bg-white/30'
                      }`}
                    >
                      {days} days
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleLike} 
                className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl transition"
              >
                <span>{isLiked ? "❤️" : "🤍"}</span>
                {isLiked ? "Liked" : "Like"}
              </button>
              
              {isRented ? (
                <button 
                  onClick={handleReturn}
                  className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition"
                >
                  Return Book
                </button>
              ) : (
                <button 
                  onClick={handleRent}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition"
                >
                  Rent Book ({rentalDuration} days)
                </button>
              )}
              
              <button 
                onClick={handleShare} 
                className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl transition"
              >
                <span>🔗</span>
                Share
              </button>
            </div>

            {/* Rental Info */}
            {isRented && (
              <div className="mt-6 p-4 bg-white/10 rounded-lg border border-white/20">
                <h4 className="font-semibold mb-2">Rental Information</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <p>Rented on: <span className="font-medium">{isRented.dateRented}</span></p>
                  <p>Due date: <span className="font-medium">{isRented.dueDate}</span></p>
                  <p>Duration: <span className="font-medium">{isRented.duration} days</span></p>
                  <p>Status: <span className="text-amber-300 font-medium">Active</span></p>
                </div>
              </div>
            )}

            {/* Comment Box */}
            <div className="mt-6 p-4 bg-white/10 rounded-lg border border-white/20">
              <h4 className="font-semibold mb-2 text-white">Comments</h4>
              
              {/* Comment Input */}
              <div className="flex gap-2 mb-4">
                <input 
                  type="text" 
                  placeholder="Write a comment..." 
                  value={comment} 
                  onChange={(e) => setComment(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button 
                  onClick={handleAddComment} 
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 rounded-lg text-white font-semibold transition"
                >
                  Post
                </button>
              </div>

              {/* Display Comments with Delete Option */}
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {comments.length === 0 && <p className="text-gray-300 text-sm">No comments yet.</p>}
                {comments.map((c, idx) => (
                  <div key={idx} className="flex justify-between items-center p-2 bg-white/10 rounded-lg border border-white/20">
                    <p className="text-white text-sm">{c}</p>
                    <button 
                      onClick={() => {
                        const updated = comments.filter((_, i) => i !== idx);
                        setComments(updated);
                        localStorage.setItem(`comments_${book.id}`, JSON.stringify(updated));
                      }}
                      className="text-red-500 hover:text-red-600 text-sm font-semibold ml-2"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;       