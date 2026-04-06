import React, { useState, useEffect } from "react";
import "../LoginPage.css";
// import { FaUser, FaLock } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
// import img1 from "../assests/students";
// import API from "../api/axios";

const LoginPage = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState({ email: "", password: "" });
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const validate = () => {
    let isValid = true;
    const newError = { email: "", password: "" };

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      newError.email = "Please enter a valid email address.";
      isValid = false;
    }

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]{8,}$/;
    if (!passwordPattern.test(password)) {
      newError.password = " Invalid Password ";
      isValid = false;
    }

    setError(newError);
    return isValid;
  };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (validate()) {
//       try {
//         const res = await API.post("/auth/login", {
//           email,
//           password,
//         });

//         localStorage.setItem("token", res.data.token);
//         navigate("/dashboard");
//       } catch (err) {
//         alert("Invalid credentials");
//       }
//     }
//   };
const handleSubmit = async (e) => {
  e.preventDefault();

  if (validate()) {
    try {
      const res = await fetch("http://localhost:5000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      // ✅ Save token
      localStorage.setItem("token", data.token);

      // ✅ Debug
      console.log("TOKEN:", data.token);
console.log("LOGIN RESPONSE:", data);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Invalid credentials");
    }
  }
};

  return (
    <div className="login-container">
      <div className="left-section">
        <div className="logo">
          {/* <h1 className="logo-text">Student Management</h1> */}
        </div>

        <div className="illustration">
          {/* <img src={img1} alt="Illustration" /> */}
        </div>
      </div>

      <div className="right-section">
        <h2 className="title">Welcome to Student Management</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <label>Email</label>

          <div className="input-group">
            {/* <FaUser className="icon" /> */}
            <input
              type="email"
              autoComplete="off"
              name="email"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          {error.email && <p className="error-text">{error.email}</p>}

          <label>Password</label>

          <div className="input-group">
            {/* <FaLock className="icon" /> */}
            <input
              type="password"
              autoComplete="new-password"
              name="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error.password && (
            <p className="error-text">{error.password}</p>
          )}

          <button type="submit" className="login-btn">
            Login
          </button>
        </form>

        <p className="subtitle">
          Don't have an account?{" "}
          <Link to="/register">
            <button className="register-btn">Register</button>
          </Link>{" "}
          Here
        </p>

        <div className="links"></div>
        <div className="remember-section"></div>
      </div>
    </div>
  );
};

export default LoginPage;