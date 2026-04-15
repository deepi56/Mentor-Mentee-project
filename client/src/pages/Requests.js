import React, { useState } from "react";

function Requests() {
  const [requests, setRequests] = useState([
    { id: 1, mentor: "Dr. Sharma", subject: "Web Development" },
    { id: 2, mentor: "Prof. Mehta", subject: "Machine Learning" }
  ]);

  return (
    <div>
      <h2>Mentor Requests</h2>

      {requests.length === 0 ? (
        <p>No requests available</p>
      ) : (
        <ul>
          {requests.map((req) => (
            <li key={req.id}>
              {req.mentor} - {req.subject}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Requests;
