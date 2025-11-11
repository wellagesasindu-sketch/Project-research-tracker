import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { DocumentItem, Project } from "../types/project";

const DocumentsPage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [projectId, setProjectId] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const fetchData = async () => {
    try {
      const [pRes, dRes] = await Promise.all([
        axiosClient.get("/api/projects"),
        axiosClient.get("/api/documents"),
      ]);
      setProjects(pRes.data);
      setDocuments(dRes.data);
    } catch {
      // handle
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !projectId) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("projectId", projectId);

    await axiosClient.post("/api/documents/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    setFile(null);
    setProjectId("");
    fetchData();
  };

  return (
    <div>
      <h2>Documents</h2>

      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <h5>Upload Document</h5>
          <form onSubmit={handleUpload}>
            <div className="row g-2 align-items-end">
              <div className="col-md-4">
                <label className="form-label">Project</label>
                <select
                  className="form-select"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                >
                  <option value="">Select project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-5">
                <label className="form-label">File</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) =>
                    setFile(e.target.files ? e.target.files[0] : null)
                  }
                />
              </div>
              <div className="col-md-3">
                <button className="btn btn-primary w-100" type="submit">
                  Upload
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <h5>All Documents</h5>
          <ul className="list-group list-group-flush">
            {documents.map((d) => (
              <li key={d.id} className="list-group-item d-flex justify-content-between">
                <span>{d.name}</span>
                <a href={d.url} target="_blank" rel="noreferrer">
                  View
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DocumentsPage;
