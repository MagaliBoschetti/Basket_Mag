import React from "react";
import { NavLink } from "react-router";
import { DASHBOARD_LINKS } from "../nav-link/header/ConfigHeader";
import "./NavDashboard.css";

const NavDashboard = () => {
  return (
    <aside
      className="vh-100 d-flex flex-column top-0 start-0"
      style={{ width: "220px", background: "rgb(180, 38, 199)" }}
    >
      <nav className="nav flex-column">
        {DASHBOARD_LINKS.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            end={link.path === "/dashboard"}
            className={({ isActive }) =>
              `nav-link text-white ${isActive ? "active-link" : ""}`
            }
          >
            <i className={`${link.icon} me-2`} />
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default NavDashboard;
