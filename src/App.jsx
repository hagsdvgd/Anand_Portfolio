import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Background from "./components/Background"; // ✅ Import Background
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Chatbot from "./pages/Chatbot";

export default function App() {
  return (
    <Router>
      <div className="relative flex flex-col min-h-screen font-sans ">
        {/* Background behind everything */}
        <Background />

        {/* Navbar at top */}
        <Navbar />

        {/* Main routed content */}
        <main className="flex-grow z-10 relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/chatbot" element={<Chatbot />} />
          </Routes>
        </main>

        {/* Footer at bottom */}
        <Footer />
      </div>
    </Router>
  );
}
