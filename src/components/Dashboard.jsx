import { useEffect, useState } from "react";
import API from "../api";
import Pricing from "./Pricing";
import "./Dashboard.css";

export default function Dashboard({ user, setUser }) {
  const [subscription, setSubscription] = useState(user?.subscription);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubscription = async () => {
      try {
        const { data } = await API.get("/subscription/me");
        setSubscription(data);
      } catch (err) {
        console.error("Subscription fetch error:", err);
        setError("Failed to load subscription details.");
      } finally {
        setLoading(false);
      }
    };

    fetchSubscription();
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/login";
  };

  if (loading)
    return <p className="loading">Loading your dashboard...</p>;

  if (error)
    return <p className="error">{error}</p>;

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-card">
        <h1 className="dashboard-title">
          Hi, {user?.name || "User"} 👋
        </h1>
        <p className="dashboard-text">
          Here’s your subscription overview. Manage your plan and explore
          features below.
        </p>

        <div className="subscription-card">
          <h2 className="subscription-title">Subscription Status</h2>
          <p>
            <strong>Plan:</strong> {subscription?.plan || "FREE"}
          </p>
          <p>
            <strong>Active:</strong>{" "}
            <span
              className={
                subscription?.isActive
                  ? "status-active"
                  : "status-inactive"
              }
            >
              {subscription?.isActive ? "Yes" : "No"}
            </span>
          </p>
          {subscription?.validUntil && (
            <p>
              <strong>Valid Until:</strong>{" "}
              {new Date(subscription.validUntil).toLocaleDateString()}
            </p>
          )}
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Pricing section under the main card */}
      <div className="dashboard-pricing-wrapper">
        <Pricing user={user} setUser={setUser} />
      </div>
    </div>
  );
}
