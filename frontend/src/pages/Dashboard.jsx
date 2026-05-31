import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const navigate = useNavigate();
  const [totalResumes, setTotalResumes] = useState(0);
  useEffect(() => {
  fetchCount();
}, []);

const fetchCount = async () => {
  try {
    const res = await axios.get(
      "https://ai-resume-builder-d1e3.onrender.com/api/resume/count"
    );

    setTotalResumes(res.data.totalResumes);
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: "40px",
          borderRadius: "15px",
          width: "500px",
          textAlign: "center",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            color: "#1e3c72",
            marginBottom: "10px",
          }}
        >
          AI Resume Builder
        </h1>

        <p
          style={{
            color: "#666",
            marginBottom: "30px",
          }}
        >
          Create professional resumes with AI assistance
        </p>
        <div
  style={{
    background: "#f3f4f6",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "25px",
  }}
>
  <h3
    style={{
      color: "#1e3c72",
      margin: 0,
    }}
  >
    Total Resumes Created
  </h3>

  <h1
    style={{
      color: "#2563eb",
      marginTop: "10px",
    }}
  >
    {totalResumes}
  </h1>
</div>

        {/* Create Resume */}
        <button
          onClick={() => navigate("/resume")}
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
            marginBottom: "15px",
          }}
        >
          Create Resume
        </button>

        {/* View Resume */}
        <button
          onClick={() => navigate("/preview")}
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "#16a34a",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
            marginBottom: "15px",
          }}
        >
          View Resume
        </button>

        {/* My Resumes */}
        <button
          onClick={() => navigate("/myresumes")}
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "#9333ea",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
            marginBottom: "15px",
          }}
        >
          My Resumes
        </button>

        {/* Logout */}
        <button
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/");
          }}
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "#dc2626",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;