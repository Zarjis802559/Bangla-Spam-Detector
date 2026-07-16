import { Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Detector from "./pages/Detector";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import History from "./components/History";

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/detect" element={<Detector />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/history" element={<History />} />
      </Routes>
    </div>
  );
}

export default App;