import { useEffect, useState } from "react";
import axios from "axios";

export default function Match() {
  const [mentors, setMentors] = useState([]);

  const interest = "Web Development"; // test value

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/match/mentors/${interest}`)
      .then((res) => setMentors(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Matched Mentors</h2>

      {mentors.map((m) => (
        <div key={m._id} style={{ border: "1px solid black", margin: "10px", padding: "10px" }}>
          <p><b>Name:</b> {m.name}</p>
          <p><b>Skills:</b> {m.skills.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}
