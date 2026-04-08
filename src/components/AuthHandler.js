import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AuthHandler = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

   
    if (!token && location.pathname.startsWith("/dashboard")) {
      navigate("/");
      return;
    }

    
    if (role === "ADMIN") return;

    
    if (role === "SCHOOL") {
      if (location.pathname === "/dashboard/schools") {
        navigate("/dashboard/students");
      }
    }

   
    if (role === "STUDENT") {
      if (!location.pathname.startsWith("/dashboard/profile")) {
        navigate("/dashboard/profile"); // ✅ FIXED
      }
    }

  }, [navigate, location.pathname]);

  return null;
};

export default AuthHandler;