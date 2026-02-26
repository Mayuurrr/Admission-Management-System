import { useState } from "react";
import API from "../api/axios";

export default function ApplicantForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    category: "",
    entryType: "Regular",
    admissionMode: "Government",
    marks: "",
    allotmentNumber: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/applicants", form);
    alert("Applicant Created");
  };

  return (
    <div className="page">
      <h2>Create Applicant</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="First Name"
          onChange={(e) =>
            setForm({ ...form, firstName: e.target.value })
          }
        />

        <input
          placeholder="Last Name"
          onChange={(e) =>
            setForm({ ...form, lastName: e.target.value })
          }
        />

        <input
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          placeholder="Phone"
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <input
          placeholder="Category (GM/SC/ST)"
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <select
          onChange={(e) =>
            setForm({ ...form, entryType: e.target.value })
          }
        >
          <option value="Regular">Regular</option>
          <option value="Lateral">Lateral</option>
        </select>

        <select
          onChange={(e) =>
            setForm({ ...form, admissionMode: e.target.value })
          }
        >
          <option value="Government">Government</option>
          <option value="Management">Management</option>
        </select>

        {form.admissionMode === "Government" && (
          <input
            placeholder="Allotment Number"
            onChange={(e) =>
              setForm({ ...form, allotmentNumber: e.target.value })
            }
          />
        )}

        <input
          placeholder="Marks"
          type="number"
          onChange={(e) =>
            setForm({ ...form, marks: e.target.value })
          }
        />

        <button type="submit">Save</button>
      </form>
    </div>
  );
}