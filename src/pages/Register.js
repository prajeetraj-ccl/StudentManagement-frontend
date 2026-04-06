// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../api/axios";

// const Register = () => {
//   const navigate = useNavigate();

//   const [form, setForm] = useState({ email: "", password: "" });

//   const handleSubmit = async () => {
//     await API.post("/auth/register", form);
//     alert("Registered");
//     navigate("/");
//   };

//   return (
//     <div>
//       <h2>Register</h2>

//       <input
//         placeholder="Email"
//         onChange={(e) => setForm({ ...form, email: e.target.value })}
//       />

//       <input
//         placeholder="Password"
//         type="password"
//         onChange={(e) => setForm({ ...form, password: e.target.value })}
//       />

//       <button onClick={handleSubmit}>Register</button>
      
//     </div>
//   );
// };

// export default Register;
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// import API from "../api/axios";
import "../LoginPage.css"; // ✅ reuse same CSS

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });

//   const handleSubmit = async () => {
//     await API.post("/auth/register", form);
//     alert("Registered");
//     navigate("/");
//   };
const handleSubmit = async () => {
  try {
    const res = await fetch("http://localhost:5000/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message || "Register failed");
      return;
    }

    alert("Registered");
    navigate("/");
  } catch (err) {
    console.error(err);
    alert("Something went wrong");
  }
};

  return (
    <div className="register-container">
      <div className="left-section"></div>

      <div className="right-section">
        <h2 className="title">Create Account</h2>

      <form
  className="login-form"
  autoComplete="off"
  onSubmit={(e) => {
    e.preventDefault();
    handleSubmit();
  }}
>
  <label>Email</label>
  <input
    name="new-email"
    type="email"
    placeholder="Enter email"
    autoComplete="off"
    value={form.email}
    onChange={(e) =>
      setForm({ ...form, email: e.target.value })
    }
  />

  <label>Password</label>
  <input
    name="new-password"
    type="password"
    placeholder="Enter password"
    autoComplete="new-password"
    value={form.password}
    onChange={(e) =>
      setForm({ ...form, password: e.target.value })
    }
  />

  <button type="submit" className="login-btn">
    Register
  </button>
</form>

        {/* ✅ LOGIN REDIRECT */}
        <p className="subtitle">
          Already have an account?
          <Link to="/">
            <button className="register-btn">Login</button>
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;