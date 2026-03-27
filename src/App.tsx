import "./App.css";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import About from "./pages/AboutSection/About";
import { ContractPage } from "./pages/ContractSection/Contract";
import Home from "./pages/HomeSection/Home";
import { InspectionSystemPage } from "./pages/ProjectsSection/InspectionSystemPage";
import { Projects } from "./pages/ProjectsSection/Projects";
import { TechStack } from "./pages/TechStackSection/TechStack";

function PortfolioHome() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <Navbar />
      <main>
        <Home />
        <About />
        <TechStack />
        <Projects />
        <ContractPage />
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioHome />} />
      <Route path="/projects/inspection-system" element={<InspectionSystemPage />} />
    </Routes>
  );
}

export default App;
