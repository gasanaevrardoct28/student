import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Smart School</h2>
      <div>
        <Link to="/">Students</Link>
        <Link to="/teachers">Teachers</Link>
        <Link to="/courses">Courses</Link>
        <Link to="/grades">Grades</Link>
      </div>
    </nav>
  );
}

export default Navbar;