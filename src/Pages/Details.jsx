import { useParams } from "react-router-dom";

function Details() {
  const { topic } = useParams();

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>{topic.toUpperCase()} Course</h1>

      <p style={{ marginTop: "10px", fontSize: "18px" }}>
        Enroll to the course <strong>{topic}</strong>.
      </p>

      <button 
        style={{
          marginTop: "20px",
          padding: "12px 20px",
          fontSize: "16px",
          border: "none",
          backgroundColor: "#007bff",
          color: "white",
          borderRadius: "6px",
          cursor: "pointer"
        }}
      >
        Submit
      </button>
    </div>
  );
}

export default Details;
