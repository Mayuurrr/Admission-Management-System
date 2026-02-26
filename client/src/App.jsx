import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import SetupProgram from "./pages/SetupProgram";
import ApplicantForm from "./pages/ApplicantForm";
import SeatAllocation from "./pages/SeatAllocation";
import AdmissionConfirmation from "./pages/AdmissionConfirmation";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/setup" element={<SetupProgram />} />
        <Route path="/applicant" element={<ApplicantForm />} />
        <Route path="/allocate" element={<SeatAllocation />} />
        <Route path="/confirm" element={<AdmissionConfirmation />} />
      </Routes>
    </>
  );
}

export default App;