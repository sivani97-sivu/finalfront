import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.dispatchEvent(new Event("authChanged"));
    navigate("/login");
  };

  return (
    <nav className="bg-black/50 backdrop-blur-md fixed w-full z-50 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/home" className="text-2xl font-bold text-emerald-400">BookStore</Link>

        <div className="hidden md:flex gap-6 items-center text-white font-semibold">
          {user?.role === "user" && (
            <>
              <Link to="/home" className="hover:text-emerald-400">Home</Link>
              <Link to="/books" className="hover:text-emerald-400">Books</Link>
              <Link to="/profile" className="hover:text-emerald-400">Profile</Link>
            </>
          )}

          {user?.role === "admin" && (
            <>
              <Link to="/admin/dashboard" className="hover:text-emerald-400">Dashboard</Link>
            </>
          )}

          {user ? (
            <button onClick={handleLogout} className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg">Logout</button>
          ) : (
            <Link to="/login" className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg">Login</Link>
          )}
        </div>

        {/* Mobile menu */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setOpen(!open)} className="text-white text-2xl">☰</button>
          {open && (
            <div className="absolute top-16 right-6 bg-black/70 backdrop-blur-md p-4 rounded-lg flex flex-col gap-4 text-white">
              {user?.role === "user" && (
                <>
                  <Link to="/home">Home</Link>
                  <Link to="/books">Books</Link>
                  <Link to="/profile">Profile</Link>
                </>
              )}
              {user?.role === "admin" && <Link to="/admin/dashboard">Dashboard</Link>}
              {user && <button onClick={handleLogout}>Logout</button>}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
