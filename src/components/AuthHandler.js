import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const AuthHandler = () => {
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // ✅ If not logged in → only block dashboard routes
    if (!token && location.pathname.startsWith("/dashboard")) {
      navigate("/");
      return;
    }

    // ✅ ADMIN → allow everything
    if (role === "ADMIN") return;

    // ✅ SCHOOL → restrict schools page
    if (role === "SCHOOL") {
      if (location.pathname === "/dashboard/schools") {
        navigate("/dashboard/students");
      }
    }

    // ✅ STUDENT → only allow profile
    if (role === "STUDENT") {
      if (!location.pathname.startsWith("/dashboard/profile")) {
        navigate("/dashboard/profile"); // ✅ FIXED
      }
    }

  }, [navigate, location.pathname]);

  return null;
};

export default AuthHandler;