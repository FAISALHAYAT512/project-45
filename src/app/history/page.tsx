export default function HistoryPage() {
  return (
    <div style={{ padding: "30px" }}>
      <h1 style={{ color: "#FF4500" }}>📜 History of the Great Fire</h1>
      <p style={{ marginTop: "15px", fontSize: "18px" }}>
        The Great Fire of London occurred in 1666 and destroyed much of the city. It started in a bakery on Pudding Lane and spread rapidly.
      </p>

      {/* History Gallery */}
      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginTop: "20px", flexWrap: "wrap" }}>
        <img src="https://images.unsplash.com/photo-1600137175150-9279a12825db" alt="Historic London Fire" style={{ width: "250px", borderRadius: "8px" }} />
        <img src="https://images.unsplash.com/photo-1600137175150-9279a12825db" alt="London 1666" style={{ width: "250px", borderRadius: "8px" }} />
      </div>
    </div>
  );
}
