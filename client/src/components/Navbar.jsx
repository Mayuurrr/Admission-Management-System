import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <div className="nav-inner">
        <div className="logo">🎓 Admission CRM</div>

        <div className="nav-links">
          <NavLink to="/" end>Dashboard</NavLink>
          <NavLink to="/setup">Setup</NavLink>
          <NavLink to="/applicant">Applicant</NavLink>
          <NavLink to="/allocate">Allocate</NavLink>
          <NavLink to="/confirm">Confirm</NavLink>
        </div>
      </div>
    </nav>
  );
}