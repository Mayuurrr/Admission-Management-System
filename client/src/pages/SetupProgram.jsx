import { useState } from "react";
import API from "../api/axios";

export default function SetupProgram() {
  const [program, setProgram] = useState({
    name: "",
    intake: "",
    quotas: [
      { name: "KCET", totalSeats: 0 },
      { name: "COMEDK", totalSeats: 0 },
      { name: "Management", totalSeats: 0 }
    ]
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/programs", program);
    alert("Program Created");
  };

  return (
    <div className="page">
      <form onSubmit={handleSubmit}>
        <h2>Create Program</h2>

        <input
          placeholder="Program Name"
          onChange={(e) => setProgram({ ...program, name: e.target.value })}
        />

        <input
          placeholder="Total Intake"
          type="number"
          onChange={(e) => setProgram({ ...program, intake: Number(e.target.value) })}
        />

        {program.quotas.map((q, i) => (
          <div key={i}>
            <label>{q.name}</label>
            <input
              type="number"
              onChange={(e) => {
                const newQuotas = [...program.quotas];
                newQuotas[i].totalSeats = Number(e.target.value);
                setProgram({ ...program, quotas: newQuotas });
              }}
            />
          </div>
        ))}

        <button type="submit">Create</button>
      </form>
    </div>
  );
}