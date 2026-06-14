import {Link, NavLink, useNavigate} from "react-router";
import { useAuth } from "../contexts/AuthContext.jsx";
import "./Menu.css";

function Menu() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <nav>
      <ul>
        <li><NavLink to="/boletos">Boletos</NavLink></li>
        <li><NavLink to="/dashboard">Dashboard</NavLink></li>
        <li><NavLink to="/faltas">Faltas</NavLink></li>
        <li><Link to="/notas">Notas</Link></li>
        <li><Link to="/requerimentos">Requerimentos</Link></li>
        <li>
          <button type="button" className="menu-logout-button" onClick={handleLogout}>
            Sair
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Menu;