import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div>
      <div className="navbar">
        <h2>Kasimov</h2>
        <ul>
          <li>
            <Link to="/createuser">CreateUser</Link>
          </li>
          <li>
            <Link to="/alluser">AllUser</Link>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
