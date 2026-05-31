import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function MyResumes() {
  const [resumes, setResumes] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchResumes();
  }, []);

  const fetchResumes = async () => {
    try {
      const res = await axios.get(
        "https://ai-resume-builder-d1e3.onrender.com/api/resume/all"
      );

      setResumes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteResume = async (id) => {
    try {
      await axios.delete(
        `https://ai-resume-builder-d1e3.onrender.com/api/resume/delete/${id}`
      );

      alert("Resume Deleted Successfully");

      fetchResumes();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        padding: "40px",
      }}
    >
      <h1
        style={{
          color: "white",
          textAlign: "center",
          marginBottom: "15px",
        }}
      >
        My Resumes
      </h1>

      <h2
  style={{
    color: "white",
    textAlign: "center",
    marginBottom: "40px", // increased
    fontWeight: "normal",
  }}
>
  Welcome to Your Resume Management Portal
</h2>

<div
  style={{
    textAlign: "center",
    marginBottom: "40px", // increased
  }}
>
  <button
    onClick={() => navigate("/dashboard")}
    style={{
      backgroundColor: "#6b7280",
      color: "white",
      border: "none",
      padding: "12px 20px",
      borderRadius: "8px",
      cursor: "pointer",
      fontSize: "16px",
    }}
  >
    Back to Dashboard
  </button>
</div>

<div
  style={{
    textAlign: "center",
    marginBottom: "35px",
  }}
>
  <input
    type="text"
    placeholder="Search by Name or Email..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "500px",
      padding: "14px",
      borderRadius: "8px",
      border: "none",
      fontSize: "16px",
    }}
  />
</div>

      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        {resumes.length === 0 ? (
          <div
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "15px",
              textAlign: "center",
            }}
          >
            No Resumes Found
          </div>
        ) : (
          resumes
  .filter((resume) => {
    return (
      resume.fullName
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      resume.email
        ?.toLowerCase()
        .includes(search.toLowerCase())
    );
  })
  .map((resume) => (
            <div
              key={resume._id}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "15px",
                marginBottom: "20px",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
            >
              <h2
                style={{
                  color: "#1e3c72",
                  marginBottom: "10px",
                }}
              >
                {resume.fullName}
              </h2>

              <p>
                <strong>Email:</strong> {resume.email}
              </p>

              <p>
                <strong>Phone:</strong> {resume.phone}
              </p>

              <p>
                <strong>Skills:</strong> {resume.skills}
              </p>

              <p>
                <strong>Projects:</strong> {resume.projects}
              </p>

              <p>
                <strong>Experience:</strong> {resume.experience}
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "15px",
                }}
              >
                <button
                  onClick={() => deleteResume(resume._id)}
                  style={{
                    backgroundColor: "#dc2626",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Delete Resume
                </button>

                <button
                  onClick={() =>
                    navigate("/editresume", {
                      state: resume,
                    })
                  }
                  style={{
                    backgroundColor: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "10px 20px",
                    borderRadius: "6px",
                    cursor: "pointer",
                  }}
                >
                  Edit Resume
                </button>
                <button
  onClick={() =>
    navigate("/preview", {
      state: resume,
    })
  }
  style={{
    backgroundColor: "#16a34a",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
  }}
>
  View Resume
</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default MyResumes;