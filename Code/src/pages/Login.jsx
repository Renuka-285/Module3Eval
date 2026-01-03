
import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  
  const { login } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogin = () => {
    const role = login(email, password);

    if (!role) {
      alert("Invalid email or password");
      return;
    }

    if (role === "admin") {
      navigate("/admin/dashboard");
    } else {
      navigate("/customers/dashboard");
    }
  };


  return (
    <div style={{ padding: "20px" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;
