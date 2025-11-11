import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axiosClient from "../api/axiosClient";
import { Project, Milestone, DocumentItem } from "../types/project";

const ProjectDetailsPage: React.FC = () => {
  const { id } = useParams();
  const [project, setProject] = useState<Project | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const [pRes, mRes, dRes] = await Promise.all([
          axiosClient.get(`/api/projects/${id}`),
          axiosClient.get(`/api/projects/${id}/milestones`),
          axiosClient.get(`/api/projects/${id}/documents`),
        ]);
        setProject(pRes.data);
        setMilestones(mRes.data);
        setDocuments(dRes.data);
      } catch {
        // handle error if needed
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (!project) return <p>Project not found.</p>;

  return (
    <div>
      <h2>{project.title}</h2>
      <p className="text-muted">{project.description}</p>
      <p>
        <strong>Status:</strong> {project.status}
      </p>

      <h4 className="mt-4">Milestones</h4>
      {milestones.length === 0 ? (
        <p className="text-muted">No milestones.</p>
      ) : (
        <ul>
          {milestones.map((m) => (
            <li key={m.id}>
              {m.title} - {m.status} (Due: {m.dueDate})
            </li>
          ))}
        </ul>
      )}

      <h4 className="mt-4">Documents</h4>
      {documents.length === 0 ? (
        <p className="text-muted">No documents.</p>
      ) : (
        <ul>
          {documents.map((d) => (
            <li key={d.id}>
              <a href={d.url} target="_blank" rel="noreferrer">
                {d.name}
              </a>{" "}
              ({d.uploadedAt})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProjectDetailsPage;
