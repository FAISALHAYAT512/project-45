export default function HomePage() {
  return (
    <div style={{ padding: "30px", textAlign: "center" }}>
      <h1 style={{ fontSize: "40px", color: "#8B0000" }}>🔥 Great Fire of London</h1>
      <p style={{ fontSize: "18px", marginTop: "15px" }}>
        Learn about the historic Great Fire of London in 1666, its causes, effects, and lessons for the future.
      </p>

      {/* Gallery Section */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "25px", flexWrap: "wrap" }}>
        <img src="https://images.unsplash.com/photo-1600137175150-9279a12825db" alt="London Fire 1" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1600137175150-9279a12825db" alt="London Fire 2" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1600137175150-9279a12825db" alt="London Fire 3" style={{ width: "250px", borderRadius: "8px" }} />
      </div>
    </div>
  );
}
