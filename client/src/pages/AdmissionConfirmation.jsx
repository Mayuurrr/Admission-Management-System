import { useState } from "react";
import API from "../api/axios";

export default function AdmissionConfirmation() {
  const [applicantId, setApplicantId] = useState("");

  const confirm = async () => {
    const res = await API.post("/admissions/confirm", {
      applicantId
    });

    alert("Admission Confirmed: " + res.data.admissionNumber);
  };

  return (
    <div className="page">
      <h2>Confirm Admission</h2>

      <input
        placeholder="Applicant ID"
        onChange={(e) => setApplicantId(e.target.value)}
      />

      <button onClick={confirm}>
        Confirm Admission
      </button>
    </div>
  );
}