import { NavLink } from "react-router-dom";
import "../styles/header.css";

export default function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="logo">ReactApp</div>

        <nav className="nav">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav__link active" : "nav__link")}
            end
          >
            Home
          </NavLink>

          <NavLink
            to="/users"
            className={({ isActive }) => (isActive ? "nav__link active" : "nav__link")}
          >
            Users
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
