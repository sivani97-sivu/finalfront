import React, { useState, useEffect } from "react";

const UserProfile = () => {
  // SVG Icons as React components
  const SaveIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
      <polyline points="17 21 17 13 7 13 7 21"></polyline>
      <polyline points="7 3 7 8 15 8"></polyline>
    </svg>
  );

  const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  );

  const EditIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
    </svg>
  );

  const CloseIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );

  const CameraIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"></path>
      <circle cx="12" cy="13" r="4"></circle>
    </svg>
  );

  const BookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  );

  const LocationIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
      <circle cx="12" cy="10" r="3"></circle>
    </svg>
  );

  // Initialize with default structure
  const initialUser = {
    name: "",
    place: "",
    age: "",
    email: "",
    education: "",
    contactDetails: "",
    phone: "",
    profileImage: "",
    favoriteGenres: "",
    readingLevel: ""
  };

  const [user, setUser] = useState(initialUser);
  const [isEditing, setIsEditing] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [previewImage, setPreviewImage] = useState("");

  // Load user data on component mount
  useEffect(() => {
    const loadUserData = () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user")) || initialUser;
        setUser(storedUser);
        if (storedUser.profileImage) {
          setPreviewImage(storedUser.profileImage);
        }
        const hasData = Object.values(storedUser).some(val => val && val !== "");
        setIsEditing(!hasData);
      } catch (error) {
        console.error("Error loading user data:", error);
      }
    };
    
    loadUserData();
  }, []);

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size should be less than 5MB");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setUser({ ...user, profileImage: base64String });
        setPreviewImage(base64String);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle save/update
  const handleSave = async () => {
    setIsLoading(true);
    
    try {
      localStorage.setItem("user", JSON.stringify(user));
      
      const users = JSON.parse(localStorage.getItem("users")) || [];
      const userExists = users.findIndex(u => u.email === user.email);
      
      if (userExists !== -1) {
        users[userExists] = user;
      } else if (user.email) {
        users.push(user);
      }
      
      localStorage.setItem("users", JSON.stringify(users));
      
      await new Promise(resolve => setTimeout(resolve, 800));
      
      setIsEditing(false);
      alert("Profile updated successfully!");
      window.dispatchEvent(new Event("authChanged"));
    } catch (error) {
      alert("Error saving profile. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const fields = [
    { label: "Full Name", type: "text", key: "name", placeholder: "John Doe", icon: "👤" },
    { label: "Location", type: "text", key: "place", placeholder: "New York, USA", icon: "📍" },
    { label: "Age", type: "number", key: "age", placeholder: "28", icon: "🎂" },
    { label: "Email", type: "email", key: "email", placeholder: "john@example.com", icon: "✉️" },
    { label: "Education", type: "text", key: "education", placeholder: "Bachelor's Degree in Computer Science", icon: "🎓" },
    { label: "Favorite Book Genres", type: "text", key: "favoriteGenres", placeholder: "Fiction, Science, History", icon: "📚" },
    { label: "Reading Level", type: "text", key: "readingLevel", placeholder: "Beginner, Intermediate, Advanced", icon: "📖" },
    { label: "Contact Details", type: "text", key: "contactDetails", placeholder: "Additional contact information", icon: "📞" },
    { label: "Phone Number", type: "tel", key: "phone", placeholder: "+1 (555) 123-4567", icon: "📱" },
  ];

  return (
    <div 
      className="min-h-screen w-full bg-cover bg-center bg-fixed flex items-center justify-center p-4"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')`
      }}
    >
      {/* Dark overlay with gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/80 backdrop-blur-sm"></div>
      
      {/* Bookshelf decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 opacity-10">
          <div className="absolute inset-0 flex">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-12 h-64 bg-gradient-to-r from-lavender-700 via-lavender-800 to-lavender-900 ml-2 rounded-sm"></div>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-64 h-64 opacity-10">
          <div className="absolute inset-0 flex">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-12 h-64 bg-gradient-to-r from-brown-700 via-brown-800 to-brown-900 ml-2 rounded-sm"></div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative w-full max-w-6xl my-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-4 drop-shadow-lg">
            <span className="bg-gradient-to-r from-lavender-400 to-lavender-600 bg-clip-text text-transparent">
              Bookworm Profile
            </span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Manage your reading profile and connect with fellow book lovers
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Profile Card - Expanded */}
          <div className="lg:w-2/5">
            <div className="bg-gradient-to-br from-black/60 via-black/50 to-black/60 backdrop-blur-xl rounded-3xl p-8 border border-lavender-500/30 shadow-2xl">
              <div className="relative group">
                <div className="w-48 h-48 mx-auto rounded-full overflow-hidden border-4 border-lavender-500/50 shadow-xl">
                  {previewImage ? (
                    <img 
                      src={previewImage} 
                      alt="Profile" 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-lavender-600 to-lavender-800 flex items-center justify-center">
                      <UserIcon />
                    </div>
                  )}
                  
                  {isEditing && (
                    <label className="absolute bottom-4 right-4 bg-lavender-500 hover:bg-lavender-600 p-3 rounded-full cursor-pointer transition-all shadow-lg hover:scale-110">
                      <CameraIcon />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="mt-8 text-center">
                <h2 className="text-3xl font-bold text-white">
                  {user.name || "Book Lover"}
                </h2>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <LocationIcon />
                  <p className="text-lavender-300">{user.place || "Add your location"}</p>
                </div>
                <p className="text-white/70 mt-2">{user.email || "reader@example.com"}</p>
                
                <div className="inline-flex items-center gap-2 mt-4 px-6 py-2 bg-lavender-900/50 rounded-full border border-lavender-500/30">
                  <BookIcon />
                  <span className="text-lavender-300 font-medium">
                    {user.readingLevel || "Reading Level"}
                  </span>
                </div>
              </div>

              <div className="mt-10 space-y-6">
                <div className="bg-black/40 p-5 rounded-2xl border border-lavender-500/20">
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <span className="text-lavender-400">📚</span> Reading Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-lavender-400">0</div>
                      <div className="text-white/70 text-sm">Books Read</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-lavender-400">0</div>
                      <div className="text-white/70 text-sm">Currently Reading</div>
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 p-5 rounded-2xl border border-lavender-500/20">
                  <h3 className="text-white font-semibold mb-3">Profile Status</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Member Since</span>
                    <span className="text-lavender-300 font-medium">2024</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-white/70">Profile</span>
                    <span className={`font-medium ${isEditing ? 'text-lavender-400' : 'text-emerald-400'}`}>
                      {isEditing ? "Editing" : "Complete"}
                    </span>
                  </div>
                </div>

                {user.favoriteGenres && (
                  <div className="bg-black/40 p-5 rounded-2xl border border-lavender-500/20">
                    <h3 className="text-white font-semibold mb-2">Favorite Genres</h3>
                    <div className="flex flex-wrap gap-2">
                      {user.favoriteGenres.split(',').map((genre, index) => (
                        <span 
                          key={index} 
                          className="px-3 py-1 bg-lavender-900/40 text-lavender-300 rounded-full text-sm border border-lavender-700/30"
                        >
                          {genre.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Edit Form - Expanded */}
          <div className="lg:w-3/5">
            <div className="bg-gradient-to-br from-black/60 via-black/50 to-black/60 backdrop-blur-xl rounded-3xl p-8 border border-lavender-500/30 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10">
                <div>
                  <h1 className="text-4xl font-bold text-white mb-2">
                    <span className="bg-gradient-to-r from-lavender-300 to-lavender-500 bg-clip-text text-transparent">
                      Reader Profile Settings
                    </span>
                  </h1>
                  <p className="text-white/60">
                    {isEditing ? "Complete your reader profile to get personalized recommendations" : "Your reader profile is ready!"}
                  </p>
                </div>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="mt-4 sm:mt-0 flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-lavender-600 to-lavender-700 hover:from-lavender-700 hover:to-lavender-800 text-white rounded-xl transition-all transform hover:scale-105"
                >
                  {isEditing ? <CloseIcon /> : <EditIcon />}
                  {isEditing ? "Cancel Edit" : "Edit Profile"}
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {fields.map(({ label, type, key, placeholder, icon }) => (
                  <div key={key} className="space-y-3">
                    <label className="text-white/90 text-base font-semibold flex items-center gap-2">
                      <span className="text-lavender-400">{icon}</span>
                      {label}
                    </label>
                    <input
                      type={type}
                      value={user[key] || ""}
                      onChange={(e) => setUser({ ...user, [key]: e.target.value })}
                      placeholder={placeholder}
                      disabled={!isEditing}
                      className={`w-full p-4 rounded-xl text-lg transition-all ${
                        isEditing 
                          ? "bg-black/50 border-2 border-lavender-500/30 text-white placeholder-white/40 focus:ring-2 focus:ring-lavender-500 focus:border-transparent" 
                          : "bg-black/30 border border-lavender-500/10 text-white/60 cursor-not-allowed"
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-12 pt-8 border-t border-lavender-500/20">
                <div className="flex flex-col sm:flex-row gap-6">
                  {isEditing && (
                    <button
                      onClick={handleSave}
                      disabled={isLoading}
                      className="flex-1 flex items-center justify-center gap-3 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-bold py-4 px-8 rounded-xl transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100 text-lg"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          Saving Profile...
                        </>
                      ) : (
                        <>
                          <SaveIcon />
                          Save & Update Profile
                        </>
                      )}
                    </button>
                  )}
                  
                  <button
  onClick={() => window.history.back()}
  className="px-8 py-4 border-2 border-lavender-500/30 text-white rounded-xl hover:bg-lavender-900/20 transition-all text-lg font-semibold"
>
  ← Back to Library
</button>

                </div>
                
                {isEditing && (
                  <div className="mt-8 p-5 bg-black/40 rounded-2xl border border-lavender-500/20">
                    <p className="text-lavender-300/80 text-center text-sm">
                      📖 Your profile helps us recommend the perfect books for you. 
                      Complete all fields for the best reading experience!
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Footer note */}
        <div className="text-center mt-10">
          <p className="text-white/50 text-sm">
            📚 Connect with fellow readers • Share book reviews • Discover new favorites
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;