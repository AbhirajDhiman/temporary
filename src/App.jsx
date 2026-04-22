import { useState } from "react";
import Dashboard from "./pages/Dashboard";
import Grades from "./pages/Grades";
import Courses from "./pages/Courses";
import BearcatBio from "./pages/BearcatBio";
import Finances from "./pages/Finances";
import AuthPage from "./pages/AuthPage";

const PAGE_MAP = {
  Dashboard: Dashboard,
  "Bearcat Bio": BearcatBio,
  Finances: Finances,
  Grades: Grades,
  Courses: Courses,
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");

  const PageComponent = PAGE_MAP[activePage] || Dashboard;

  if (!isAuthenticated) {
    return <AuthPage onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <PageComponent
      activePage={activePage}
      onNavigate={setActivePage}
    />
  );
}
