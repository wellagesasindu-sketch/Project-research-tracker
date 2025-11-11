import React from "react";
import { useAuth } from "../auth/AuthContext";
import { Link } from "react-router-dom";

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div>
      <h2 className="mb-3">Welcome, {user?.username}</h2>
      <p className="text-muted">
        Role: <strong>{user?.role}</strong>
      </p>

      <div className="row g-3 mt-2">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Projects</h5>
              <p className="text-muted mb-2">
                View and manage research projects.
              </p>
              <Link to="/projects" className="btn btn-outline-primary btn-sm">
                Go to Projects
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Milestones</h5>
              <p className="text-muted mb-2">
                Track project milestones and deadlines.
              </p>
              <Link to="/milestones" className="btn btn-outline-primary btn-sm">
                Go to Milestones
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5>Documents</h5>
              <p className="text-muted mb-2">
                Upload and manage project documents.
              </p>
              <Link to="/documents" className="btn btn-outline-primary btn-sm">
                Go to Documents
              </Link>
            </div>
          </div>
        </div>
      </div>

      {user?.role === "ADMIN" && (
        <div className="mt-4">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <h5>Admin Panel</h5>
              <p className="text-muted mb-2">
                Manage users and system-level configurations.
              </p>
              <Link to="/admin" className="btn btn-danger btn-sm">
                Go to Admin Panel
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
