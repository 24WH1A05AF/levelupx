import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SessionProvider } from "./context/SessionContext";
import LandingPage from "./pages/LandingPage";
import Dashboard from "./pages/Dashboard";
import MCQPage from "./pages/MCQPage";
import CodingPage from "./pages/CodingPage";
import DescriptivePage from "./pages/DescriptivePage";
import ResultsPage from "./pages/ResultsPage";
import NavBar from "./components/NavBar";
import "./App.css";

export default function App() {
  return (
    <SessionProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<><NavBar /><Dashboard /></>} />
            <Route path="/mcq" element={<><NavBar /><MCQPage /></>} />
            <Route path="/coding" element={<><NavBar /><CodingPage /></>} />
            <Route path="/descriptive" element={<><NavBar /><DescriptivePage /></>} />
            <Route path="/results" element={<><NavBar /><ResultsPage /></>} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </BrowserRouter>
    </SessionProvider>
  );
}
