import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Grades from "./pages/Grades";
import Courses from "./pages/Courses";

const PAGE_MAP = {
  Dashboard: Dashboard,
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
