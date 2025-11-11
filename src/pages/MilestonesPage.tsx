import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { Milestone, Project } from "../types/project";

const MilestonesPage: React.FC = () => {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState({
    projectId: "",
    title: "",
    dueDate: "",
    status: "PENDING",
  });

  const fetchData = async () => {
    try {
      const [mRes, pRes] = await Promise.all([
        axiosClient.get("/api/milestones"),
        axiosClient.get("/api/projects"),
      ]);
      setMilestones(mRes.data);
      setProjects(pRes.data);
    } catch {
      // handle error
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.projectId || !form.title || !form.dueDate) return;
    await axiosClient.post("/api/milestones", {
      ...form,
      projectId: Number(form.projectId),
    });
    setForm({ projectId: "", title: "", dueDate: "", status: "PENDING" });
    fetchData();
  };

  return (
    <div>
      <h2>Milestones</h2>

      <div className="row g-3">
        <div className="col-md-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>Create Milestone</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-2">
                  <label className="form-label">Project</label>
                  <select
                    name="projectId"
                    value={form.projectId}
                    onChange={handleChange}
                    className="form-select"
                  >
                    <option value="">Select project</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="mb-2">
                  <label className="form-label">Title</label>
                  <input
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <div className="mb-2">
                  <label className="form-label">Due Date</label>
                  <input
                    type="date"
                    name="dueDate"
                    value={form.dueDate}
                    onChange={handleChange}
                    className="form-control"
                  />
                </div>
                <button className="btn btn-primary w-100 mt-2" type="submit">
                  Save
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-md-8">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>All Milestones</h5>
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Project</th>
                      <th>Title</th>
                      <th>Due Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {milestones.map((m) => {
                      const project = projects.find(
                        (p) => p.id === m.projectId
                      );
                      return (
                        <tr key={m.id}>
                          <td>{project?.title || m.projectId}</td>
                          <td>{m.title}</td>
                          <td>{m.dueDate}</td>
                          <td>{m.status}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilestonesPage;
