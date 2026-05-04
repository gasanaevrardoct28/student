import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Students from "./pages/Students";
import Teachers from "./pages/Teachers";
import Courses from "./pages/Courses";
import Grades from "./pages/Grades";

function App() {
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Students />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/grades" element={<Grades />} />
        </Routes>
      </div>
    </>
  );
}

export default App;