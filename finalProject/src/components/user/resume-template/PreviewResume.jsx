import React, { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import ResumeServices from "../../../services/ResumeServices";
import html2pdf from "html2pdf.js";
import Template1 from "./Template1";
import Template2 from "./Template2";
import Template3 from "./Template3";

function PreviewResume() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const template = searchParams.get("template");
  const preview = searchParams.get("preview");
  const [resume, setresume] = useState({});

  useEffect(() => {
    const fetchResume = async () => {
      const data = await ResumeServices.getById(id);
      if (data) {
        setresume(data);
      }
    };
    fetchResume();
  }, [id]);

  const downloadPdf = () => {
    const element = document.getElementById("resume");
    const options = {
      margin: 0.2,
      filename: `${resume.FullName || "Student"}_Resume.pdf`,
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 1.5, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };
    html2pdf().set(options).from(element).save();
  };

  return (
    <>
      <div className="bg-dark text-white py-2 px-3 px-md-4 d-flex flex-wrap justify-content-between align-items-center" style={{ gap: "8px" }}>
        <div className="d-flex flex-wrap align-items-center" style={{ gap: "8px" }}>
          <Link to={`/choosetemplate/${id}`} className="btn btn-outline-light btn-sm">
            ← Change Template
          </Link>
          <Link to="/my-resumes" className="btn btn-outline-info btn-sm">
            My Resumes
          </Link>
        </div>
        {preview === "false" && (
          <button onClick={downloadPdf} className="btn btn-success btn-sm">
            Download as PDF
          </button>
        )}
      </div>

      <div className="p-2 p-md-4" style={{ overflowX: "auto" }}>
        <div id="resume">
          {template === "1" && <Template1 resume={resume} preview={preview} />}
          {template === "2" && <Template2 resume={resume} preview={preview} />}
          {template === "3" && <Template3 resume={resume} preview={preview} />}
        </div>
      </div>

      {preview === "false" && (
        <div className="text-center my-5">
          <button onClick={downloadPdf} className="btn btn-info">
            Download as PDF
          </button>
        </div>
      )}
    </>
  );
}

export default PreviewResume;
