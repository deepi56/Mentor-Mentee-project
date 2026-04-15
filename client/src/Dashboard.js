import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  return (
    <div>
      <h1>Student Dashboard</h1>
      <p>Welcome to Mentor Connect Platform</p>

      <button onClick={() => navigate("/requests")}>
        Mentor Requests
      </button>

      <button onClick={() => navigate("/sessions")}>
        My Sessions
      </button>

      <button onClick={() => navigate("/messages")}>
        Chat Messages
      </button>

      <br /><br />

      <button onClick={() => {
        localStorage.removeItem("token");
        navigate("/login");
      }}>
        Logout
      </button>
    </div>
  );
}

export default Dashboard;
