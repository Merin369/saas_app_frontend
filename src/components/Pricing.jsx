import API from "../api";
import { useState } from "react";
import "./Pricing.css";

export default function Pricing({ user, setUser }) {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpgrade = async () => {
    try {
      setLoading(true);
      setMessage("Upgrading your plan...");
      const { data } = await API.post("/subscription/upgrade", { plan: "PRO" });

      const updatedUser = { ...user, subscription: data.subscription };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setMessage("🎉 Subscription upgraded to PRO!");
    } catch (err) {
      console.error("Upgrade error:", err);
      setMessage(err.response?.data?.message || "Failed to upgrade subscription");
    } finally {
      setLoading(false);
    }
  };

  const handleDowngrade = async () => {
    try {
      setLoading(true);
      setMessage("Downgrading your plan...");
      const { data } = await API.post("/subscription/downgrade");

      const updatedUser = { ...user, subscription: data.subscription };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      setUser(updatedUser);
      setMessage("Plan downgraded to FREE.");
    } catch (err) {
      console.error("Downgrade error:", err);
      setMessage(err.response?.data?.message || "Failed to downgrade subscription");
    } finally {
      setLoading(false);
    }
  };

  const isPro = user?.subscription?.plan === "PRO" && user.subscription.isActive;

  return (
    <div className="pricing-container">
      <h2 className="pricing-title">Choose Your Plan</h2>
      <p className="pricing-subtitle">
        Upgrade anytime to unlock full access and premium support.
      </p>

      <div className="pricing-grid">
        {/* FREE PLAN */}
        <div className={`pricing-card free-plan ${!isPro ? "active-plan" : ""}`}>
          <h3>Free Plan</h3>
          <p className="plan-desc">
            Basic access with limited features.
          </p>
          <p className="plan-price">₹0 / month</p>
          <ul className="plan-features">
            <li>✔ Basic dashboard</li>
            <li>✔ Limited usage</li>
            <li>✖ No priority support</li>
          </ul>
          {!isPro ? (
            <button className="plan-btn-outline">Current Plan</button>
          ) : (
            <button
              onClick={handleDowngrade}
              className="plan-btn-outline"
              disabled={loading}
            >
              {loading ? "Processing..." : "Downgrade to Free"}
            </button>
          )}
        </div>

        {/* PRO PLAN */}
        <div className={`pricing-card pro-plan ${isPro ? "active-plan" : ""}`}>
          <h3>Pro Plan</h3>
          <p className="plan-desc">
            Unlock full features, analytics, and priority support.
          </p>
          <p className="plan-price">₹999 / month</p>
          <ul className="plan-features">
            <li>✔ Advanced dashboard</li>
            <li>✔ Priority support</li>
            <li>✔ Unlimited usage</li>
          </ul>
          {isPro ? (
            <button className="plan-btn" disabled>
              ✅ Subscribed
            </button>
          ) : (
            <button
              onClick={handleUpgrade}
              className="plan-btn"
              disabled={loading}
            >
              {loading ? "Processing..." : "Upgrade to PRO"}
            </button>
          )}
        </div>
      </div>

      {message && <p className="plan-message">{message}</p>}
    </div>
  );
}
