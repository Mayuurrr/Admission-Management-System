import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/dashboard").then(res => setData(res.data));
  }, []);

  if (!data) return <div className="page">Loading...</div>;

  return (
    <div className="page">
      <h2>Dashboard Overview</h2>

      <div className="dashboard-grid">
        <div className="card">
          <h3>Total Intake</h3>
          <p>{data.totalIntake}</p>
        </div>

        <div className="card">
          <h3>Total Admitted</h3>
          <p>{data.totalAdmitted}</p>
        </div>
      </div>

      <h2>Program Wise Seat Status</h2>

      {data.programs.map(p => (
        <div key={p._id} className="card">
          <h3>{p.name}</h3>

          {p.quotas.map(q => (
            <p key={q.name}>
              {q.name}: {q.filledSeats}/{q.totalSeats}
            </p>
          ))}

          <p>
            Remaining:{" "}
            {p.intake -
              p.quotas.reduce(
                (sum, q) => sum + q.filledSeats,
                0
              )}
          </p>
        </div>
      ))}
    </div>
  );
}