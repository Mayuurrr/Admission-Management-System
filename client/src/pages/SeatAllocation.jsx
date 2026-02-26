import { useState, useEffect } from "react";
import API from "../api/axios";

export default function SeatAllocation() {
  const [programs, setPrograms] = useState([]);
  const [applicantId, setApplicantId] = useState("");
  const [programId, setProgramId] = useState("");
  const [quotaName, setQuotaName] = useState("");

  useEffect(() => {
    API.get("/programs").then(res => setPrograms(res.data));
  }, []);

  const selectedProgram = programs.find(p => p._id === programId);
  const selectedQuota = selectedProgram?.quotas.find(
    q => q.name === quotaName
  );

  const isFull =
    selectedQuota &&
    selectedQuota.filledSeats >= selectedQuota.totalSeats;

  const allocate = async () => {
    await API.post("/admissions/allocate", {
      applicantId,
      programId,
      quotaName
    });
    alert("Seat Allocated");
  };

  return (
    <div className="page">
      <h2>Seat Allocation</h2>

      <input
        placeholder="Applicant ID"
        onChange={(e) => setApplicantId(e.target.value)}
      />

      <select onChange={(e) => setProgramId(e.target.value)}>
        <option>Select Program</option>
        {programs.map(p => (
          <option key={p._id} value={p._id}>
            {p.name}
          </option>
        ))}
      </select>

      {selectedProgram && (
        <>
          <h3>Quota Status</h3>
          {selectedProgram.quotas.map(q => (
            <div key={q.name} className="card">
              <p>{q.name}</p>
              <p>
                {q.filledSeats} / {q.totalSeats}
              </p>
              <p>
                Remaining: {q.totalSeats - q.filledSeats}
              </p>
            </div>
          ))}
        </>
      )}

      <input
        placeholder="Quota Name (KCET/COMEDK/Management)"
        onChange={(e) => setQuotaName(e.target.value)}
      />

      <button disabled={isFull} onClick={allocate}>
        {isFull ? "Quota Full" : "Allocate Seat"}
      </button>
    </div>
  );
}