// src/components/AdminDashboard.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("movies");

  const sampleMovies = [
    { id: 1, title: "Inception", genre: "Sci-Fi", year: 2010 },
    { id: 2, title: "The Dark Knight", genre: "Action", year: 2008 },
    { id: 3, title: "Interstellar", genre: "Sci-Fi", year: 2014 }
  ];

  const sampleUsers = [
    { id: 1, name: "Meghana", email: "meghana@example.com" },
    { id: 2, name: "Kavya", email: "kavya@example.com" },
    { id: 3, name: "Rahul", email: "rahul@example.com" }
  ];

  const sampleReviews = [
    { id: 1, user: "Meghana", review: "Amazing movie!", date: "2025-09-10" },
    { id: 2, user: "Kavya", review: "Loved the visuals!", date: "2025-09-12" },
    { id: 3, user: "Rahul", review: "Great performances!", date: "2025-09-13" }
  ];

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
        minHeight: "100vh",
        backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), 
          url("https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=1600&q=80")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          fontSize: "2.5rem",
          marginBottom: "20px",
          textShadow: "2px 2px 8px rgba(0,0,0,0.6)"
        }}
      >
        🎬 Admin Dashboard
      </h1>

      {/* Navigation */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          marginBottom: "30px"
        }}
      >
        {["movies", "add", "users", "reviews"].map((tab) => (
          <motion.button
            key={tab}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "12px 25px",
              borderRadius: "10px",
              border: "none",
              cursor: "pointer",
              fontWeight: "600",
              background: activeTab === tab ? "#FFD700" : "#222",
              color: activeTab === tab ? "#000" : "#fff",
              transition: "all 0.3s",
              boxShadow: "0 5px 15px rgba(0,0,0,0.5)"
            }}
          >
            {tab === "movies" && "All Movies"}
            {tab === "add" && "Add New Movie"}
            {tab === "users" && "All Users"}
            {tab === "reviews" && "All Reviews"}
          </motion.button>
        ))}
      </div>

      {/* All Movies */}
      {activeTab === "movies" && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "20px"
          }}
        >
          {sampleMovies.map((movie) => (
            <motion.div
              key={movie.id}
              whileHover={{ scale: 1.05 }}
              className="movie-card"
              style={{
                padding: "20px",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.5)",
                background: "rgba(0,0,0,0.6)"
              }}
            >
              <h3 style={{ marginBottom: "10px", color: "#FFD700" }}>
                {movie.title}
              </h3>
              <p>
                <strong>Genre:</strong> {movie.genre}
              </p>
              <p>
                <strong>Year:</strong> {movie.year}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Add New Movie */}
      {activeTab === "add" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          style={{
            maxWidth: "500px",
            margin: "auto",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.5)",
            background: "rgba(0,0,0,0.7)"
          }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#FFD700" }}>
            ➕ Add New Movie
          </h2>
          <form>
            <motion.input
              whileFocus={{ scale: 1.05 }}
              type="text"
              placeholder="Movie Title"
              style={inputStyle}
            />
            <motion.input
              whileFocus={{ scale: 1.05 }}
              type="text"
              placeholder="Genre"
              style={inputStyle}
            />
            <motion.input
              whileFocus={{ scale: 1.05 }}
              type="number"
              placeholder="Year"
              style={inputStyle}
            />
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "15px",
                border: "none",
                borderRadius: "10px",
                background: "#FFD700",
                color: "#000",
                fontWeight: "700",
                cursor: "pointer",
                fontSize: "1rem"
              }}
            >
              Add Movie
            </motion.button>
          </form>
        </motion.div>
      )}

      {/* All Users */}
      {activeTab === "users" && (
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: "600px", margin: "auto" }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#FFD700" }}>
            👥 All Users
          </h2>
          {sampleUsers.map((user) => (
            <motion.div
              key={user.id}
              whileHover={{ scale: 1.03 }}
              style={{
                padding: "15px",
                margin: "10px 0",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.1)",
                color: "#fff"
              }}
            >
              <p><strong>{user.name}</strong></p>
              <p>{user.email}</p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* All Reviews */}
      {activeTab === "reviews" && (
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: "700px", margin: "auto" }}
        >
          <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#FFD700" }}>
            ⭐ All Reviews
          </h2>
          {sampleReviews.map((review) => (
            <motion.div
              key={review.id}
              whileHover={{ scale: 1.03 }}
              style={{
                padding: "15px",
                margin: "10px 0",
                border: "1px solid rgba(255,255,255,0.2)",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.1)",
                color: "#fff"
              }}
            >
              <p><strong>{review.user}</strong> ({review.date})</p>
              <p>"{review.review}"</p>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

// Reusable Input Style
const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  borderRadius: "8px",
  border: "none",
  fontSize: "1rem"
};

export default AdminDashboard;
