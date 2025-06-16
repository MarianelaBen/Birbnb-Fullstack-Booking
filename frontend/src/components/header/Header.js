import "./Header.css";
import logo from "../../logo.png";
import Navbar from "../navbar/Navbar";
import { useNavigate } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";

function Header({ onSearch }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };
  return (
    <header className="header">
      <div className="header-section left">
        <img src={logo} alt="Birbnb logo" width={100} height={80} />
      </div>
      <Navbar onSearch={onSearch} />
      <div className="header-section right">
        <Dropdown>
          <Dropdown.Toggle variant="success" id="dropdown-basic">
            ☰
          </Dropdown.Toggle>

          <Dropdown.Menu>
            <Dropdown.Item onClick={handleLogin} href="">
              Iniciá sesión
            </Dropdown.Item>
            <Dropdown.Item onClick={handleRegister} href="">
              Registrate
            </Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>
      </div>
    </header>
  );
}

export default Header;
