import React, { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";

interface UserItem {
  id: number;
  username: string;
  email: string;
  role: string;
}

const AdminPage: React.FC = () => {
  const [users, setUsers] = useState<UserItem[]>([]);

  const fetchUsers = async () => {
    try {
      const res = await axiosClient.get("/api/admin/users");
      setUsers(res.data);
    } catch {
      // handle
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <h2>Admin Panel</h2>
      <p className="text-muted">Manage users & roles (ADMIN only).</p>
      <div className="table-responsive">
        <table className="table table-sm">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPage;
