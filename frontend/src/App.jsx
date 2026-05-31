import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeForm from "./pages/ResumeForm";
import ResumePreview from "./pages/ResumePreview";
import MyResumes from "./pages/MyResumes";
import EditResume from "./pages/EditResume";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/resume" element={<ResumeForm />} />
        <Route path="/preview" element={<ResumePreview />} />
        <Route path="/myresumes" element={<MyResumes />} />
        <Route path="/editresume" element={<EditResume />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;