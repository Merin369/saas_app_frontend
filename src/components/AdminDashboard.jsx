import { useEffect, useState } from "react";
import API from "../api";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Ensure only admin users can access this page
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (!storedUser || storedUser.role !== "admin") {
      window.location.href = "/dashboard";
      return;
    }

    const fetchUsers = async () => {
      try {
        setLoading(true);
        const { data } = await API.get("/admin/users");
        setUsers(data);
      } catch (err) {
        console.error("Error fetching users:", err);
        setError("Failed to load users. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // ✅ Optional manual refresh
  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      const { data } = await API.get("/admin/users");
      setUsers(data);
    } catch (err) {
      console.error("Error refreshing users:", err);
      setError("Failed to refresh user list.");
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) return <p className="loading">Loading users...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <div className="admin-wrapper">
      <div className="admin-card">
        <h1 className="admin-title">Admin Dashboard</h1>
        <p className="admin-subtitle">
          Manage users, roles, and subscriptions.
        </p>

        <div className="admin-actions">
          <button onClick={handleRefresh} disabled={refreshing} className="refresh-btn">
            {refreshing ? "Refreshing..." : "↻ Refresh List"}
          </button>
        </div>

        <div className="table-wrapper">
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Plan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u) => (
                  <tr key={u._id}>
                    <td>{u.name}</td>
                    <td>{u.email}</td>
                    <td className={u.role === "admin" ? "admin-role" : ""}>{u.role}</td>
                    <td>{u.subscription?.plan || "FREE"}</td>
                    <td>
                      {u.subscription?.isActive ? (
                        <span className="status-active">Active</span>
                      ) : (
                        <span className="status-inactive">Inactive</span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="no-users">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
