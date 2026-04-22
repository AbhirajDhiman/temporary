import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Grades from "./pages/Grades";
import Courses from "./pages/Courses";
import BearcatBio from "./pages/BearcatBio";
import Finances from "./pages/Finances";

const PAGE_MAP = {
  Dashboard: Dashboard,
  "Bearcat Bio": BearcatBio,
  Finances: Finances,
  Grades: Grades,
  Courses: Courses,
};

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const PageComponent = PAGE_MAP[activePage] || Dashboard;

  return (
    <PageComponent
      activePage={activePage}
      onNavigate={setActivePage}
    />
  );
}
