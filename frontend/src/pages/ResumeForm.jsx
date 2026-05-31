import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ResumeForm() {
  const navigate = useNavigate();

  const [resume, setResume] = useState({
    fullName: "",
    email: "",
    phone: "",
    photo: "",
    summary: "",
    education: "",
    skills: "",
    projects: "",
    experience: "",
    template: "professional",
  });

  const handleChange = (e) => {
    setResume({
      ...resume,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      setResume((prev) => ({
        ...prev,
        photo: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  };

  const generateSummary = () => {
    const summaryText = `Motivated and detail-oriented Computer Science student with skills in ${resume.skills}. Experienced in developing projects such as ${resume.projects}. Passionate about software development, problem solving, and learning modern technologies.`;

    setResume({
      ...resume,
      summary: summaryText,
    });
  };

  const handleSave = async () => {
    try {
      await axios.post(
        "https://ai-resume-builder-d1e3.onrender.com/api/resume/save",
        resume
      );

      alert("Resume Saved Successfully!");
    } catch (error) {
      console.error(error);
      alert("Error Saving Resume");
    }
  };

  const handlePreview = () => {
    navigate("/preview", {
      state: resume,
    });
  };
  const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "16px",
};

const textareaStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "15px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  fontSize: "16px",
};

const blueButton = {
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px",
};

const greenButton = {
  backgroundColor: "#16a34a",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "8px",
  cursor: "pointer",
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
      padding: "30px",
    }}
  >
    <div
      style={{
        background: "#fff",
        width: "800px",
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
        Create Resume
      </h1>

      {resume.photo && (
        <div style={{ textAlign: "center" }}>
          <img
            src={resume.photo}
            alt="Profile"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              objectFit: "cover",
              marginBottom: "20px",
              border: "3px solid #2563eb",
            }}
          />
        </div>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          const reader = new FileReader();

          reader.onloadend = () => {
            setResume({
              ...resume,
              photo: reader.result,
            });
          };

          if (file) {
            reader.readAsDataURL(file);
          }
        }}
      />

      <br /><br />

      <input
        type="text"
        name="fullName"
        placeholder="Full Name"
        value={resume.fullName}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={resume.email}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone"
        value={resume.phone}
        onChange={handleChange}
        style={inputStyle}
      />
      <h3 style={{ color: "#1e3c72" }}>
  Resume Template
</h3>

<select
  name="template"
  value={resume.template}
  onChange={handleChange}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "20px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
  }}
>
  <option value="professional">
    Professional Template
  </option>

  <option value="modern">
    Modern Template
  </option>

  <option value="creative">
    Creative Template
  </option>
</select>

      <h3 style={{ color: "#1e3c72" }}>
        Professional Summary
      </h3>

      <textarea
        name="summary"
        placeholder="Professional Summary"
        value={resume.summary}
        onChange={handleChange}
        rows="5"
        style={textareaStyle}
      />

      <button
  type="button"
  onClick={generateSummary}
  style={{
    ...blueButton,
    marginBottom: "20px",
  }}
>
  Generate AI Summary
</button>
      <textarea
        name="education"
        placeholder="Education"
        value={resume.education}
        onChange={handleChange}
        rows="4"
        style={textareaStyle}
      />

      <textarea
        name="skills"
        placeholder="Skills"
        value={resume.skills}
        onChange={handleChange}
        rows="4"
        style={textareaStyle}
      />

      <textarea
        name="projects"
        placeholder="Projects"
        value={resume.projects}
        onChange={handleChange}
        rows="4"
        style={textareaStyle}
      />

      <textarea
        name="experience"
        placeholder="Experience"
        value={resume.experience}
        onChange={handleChange}
        rows="4"
        style={textareaStyle}
      />

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginTop: "20px",
        }}
      >
        <button
          onClick={handleSave}
          style={greenButton}
        >
          Save Resume
        </button>

        <button
          onClick={handlePreview}
          style={blueButton}
        >
          Preview Resume
        </button>
      </div>
    </div>
  </div>
);
}

export default ResumeForm;