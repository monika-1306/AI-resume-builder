import { useLocation } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

function ResumePreview() {
  const { state } = useLocation();
  if (!state) {
  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
      }}
    >
      <h2>No Resume Data Found</h2>

      <button
        onClick={() => window.history.back()}
        style={{
          padding: "10px 20px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Go Back
      </button>
    </div>
  );
}
  const templateStyles = {
  professional: {
    headerColor: "#1e3a8a",
    background: "#ffffff",
  },
  modern: {
    headerColor: "#059669",
    background: "#f0fdf4",
  },
  creative: {
    headerColor: "#9333ea",
    background: "#faf5ff",
  },
};

const currentTemplate =
  templateStyles[state.template] ||
  templateStyles.professional;

  if (!state) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>No Resume Data Found</h2>
      </div>
    );
  }

  const downloadPDF = () => {
    const input = document.getElementById("resume");

    html2canvas(input, {
      scale: 2,
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF("p", "mm", "a4");

      const pdfWidth = pdf.internal.pageSize.getWidth();

      const pdfHeight =
        (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(
        imgData,
        "PNG",
        0,
        0,
        pdfWidth,
        pdfHeight
      );

      pdf.save("Resume.pdf");
    });
  };
  const downloadDOCX = async () => {
  const doc = new Document({
    sections: [
      {
        children: [
          new Paragraph({
            children: [
              new TextRun({
                text: state.fullName,
                bold: true,
                size: 32,
              }),
            ],
          }),

          new Paragraph(state.email),
          new Paragraph(state.phone),

          new Paragraph(""),

          new Paragraph("Professional Summary"),
          new Paragraph(state.summary),

          new Paragraph(""),

          new Paragraph("Education"),
          new Paragraph(state.education),

          new Paragraph(""),

          new Paragraph("Skills"),
          new Paragraph(state.skills),

          new Paragraph(""),

          new Paragraph("Projects"),
          new Paragraph(state.projects),

          new Paragraph(""),

          new Paragraph("Experience"),
          new Paragraph(state.experience),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);

  saveAs(blob, "Resume.docx");
};

  return (
    <div
      style={{
        background: currentTemplate.background,
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      <div
        id="resume"
        style={{
          maxWidth: "900px",
          margin: "auto",
          background: "white",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 0 15px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ textAlign: "center" }}>
          {state.photo && (
            <img
              src={state.photo}
              alt="Profile"
              style={{
                width: "140px",
                height: "140px",
                borderRadius: "50%",
                objectFit: "cover",
                border: `4px solid ${currentTemplate.headerColor}`,
                marginBottom: "20px",
              }}
            />
          )}

          <h1
            style={{
              fontSize: "48px",
              color: "#222",
              marginBottom: "10px",
            }}
          >
            {state.fullName}
          </h1>

          <p
            style={{
              fontSize: "20px",
            }}
          >
            {state.email} | {state.phone}
          </p>
        </div>

        <hr style={{ margin: "25px 0" }} />

        <section>
          <h2
            style={{
              color: currentTemplate.headerColor,
              borderBottom: "2px solid #1e3a8a",
            }}
          >
            Professional Summary
          </h2>

          <p>{state.summary}</p>
        </section>

        <section style={{ marginTop: "25px" }}>
          <h2
            style={{
              color: currentTemplate.headerColor,
              borderBottom: "2px solid #1e3a8a",
            }}
          >
            Education
          </h2>

          <p>{state.education}</p>
        </section>

        <section style={{ marginTop: "25px" }}>
          <h2
            style={{
              color: currentTemplate.headerColor,
              borderBottom: "2px solid #1e3a8a",
            }}
          >
            Skills
          </h2>

          <p>{state.skills}</p>
        </section>

        <section style={{ marginTop: "25px" }}>
          <h2
            style={{
              color: currentTemplate.headerColor,
              borderBottom: "2px solid #1e3a8a",
            }}
          >
            Projects
          </h2>

          <p>{state.projects}</p>
        </section>

        <section style={{ marginTop: "25px" }}>
          <h2
            style={{
              color: currentTemplate.headerColor,
              borderBottom: "2px solid #1e3a8a",
            }}
          >
            Experience
          </h2>

          <p>{state.experience}</p>
        </section>
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: "20px",
        }}
      >
        <button
          onClick={downloadPDF}
          style={{
            background: "#2563eb",
            color: "white",
            border: "none",
            padding: "12px 25px",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default ResumePreview;