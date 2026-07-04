import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = () => {
    localStorage.setItem("user", "true");
    navigate("/checkout");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Login Page</h1>

      <button onClick={handleLogin}>
        Login as Guest
      </button>
    </div>
  );
}

export default Login;