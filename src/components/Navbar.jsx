import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear token
    navigate("/login"); // redirect to login
  };

  return (
    <nav style={{ padding: "10px", background: "#333", color: "white" , display:"flex" , justifyContent:"space-around" , fontSize:"20px" }}>
      <Link to="/" style={{ marginRight: "10px", color: "white" }}>Signup</Link>
      <Link to="/login" style={{ marginRight: "10px", color: "white" }}>Login</Link>
      <Link to="/chat" style={{ marginRight: "10px", color: "white" }}>Chat</Link>
      <button 
        onClick={handleLogout} 
        style={{
          background: "red",
          color: "white",
          border: "none",
          padding: "5px 10px",
          cursor: "pointer"
        }}
      >
        Logout
      </button>
    </nav>
  );
}
