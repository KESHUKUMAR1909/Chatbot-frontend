import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Chat from "./components/Chat";
import Navbar from "./components/Navbar";

function App() {
  const token = localStorage.getItem("token");

  return (
    <Router>
      <Navbar />
      <Routes>
        {/* If logged in → go to chat, else → signup */}
        <Route path="/" element={token ? <Navigate to="/chat" /> : <Signup />} />
        
        <Route path="/login"  element={token ? <Navigate to="/chat" /> :<Login />} />
        
        {/* Protect chat route */}
        <Route path="/chat" element={token ? <Chat /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
