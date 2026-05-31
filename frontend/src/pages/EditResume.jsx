import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function EditResume() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [resume, setResume] = useState(state);

  const handleChange = (e) => {
    setResume({
      ...resume,
      [e.target.name]: e.target.value,
    });
  };

  const updateResume = async () => {
    try {
      await axios.put(
        `https://ai-resume-builder-d1e3.onrender.com/api/resume/update/${resume._id}`,
        resume
      );

      alert("Resume Updated Successfully");
      navigate("/myresumes");
    } catch (error) {
      console.log(error);
      alert("Update Failed");
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "white",
          width: "600px",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#1e3c72",
            marginBottom: "30px",
          }}
        >
          Edit Resume
        </h1>

        <input
          type="text"
          name="fullName"
          value={resume.fullName}
          onChange={handleChange}
          placeholder="Full Name"
          style={inputStyle}
        />

        <input
          type="email"
          name="email"
          value={resume.email}
          onChange={handleChange}
          placeholder="Email"
          style={inputStyle}
        />

        <textarea
          name="skills"
          value={resume.skills}
          onChange={handleChange}
          placeholder="Skills"
          rows="4"
          style={inputStyle}
        />

        <textarea
          name="projects"
          value={resume.projects}
          onChange={handleChange}
          placeholder="Projects"
          rows="4"
          style={inputStyle}
        />

        <textarea
          name="experience"
          value={resume.experience}
          onChange={handleChange}
          placeholder="Experience"
          rows="4"
          style={inputStyle}
        />

        <button
          onClick={updateResume}
          style={{
            width: "100%",
            padding: "15px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          Update Resume
        </button>
        <button
  onClick={() => navigate("/dashboard")}
  style={{
    width: "100%",
    padding: "15px",
    backgroundColor: "#6b7280",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "18px",
    cursor: "pointer",
    marginTop: "10px",
  }}
>
  Back to Dashboard
</button>
      </div>
    </div>
  );
}

export default EditResume;