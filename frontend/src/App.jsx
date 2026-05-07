import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AIPlanner from "./pages/AIPlanner";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<AIPlanner />} />
      </Routes>
    </BrowserRouter>
  );
}