// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Dashboard from "./pages/Dashboard";
// import Schools from "./pages/Schools";
// import Students from "./pages/Students";
// import LoginPage from "./pages/LoginPage";
// import Register from "./pages/Register";
// import ProtectedRoute from "./components/ProtectedRoute";
// import DeletedSchools from "./pages/DeletedSchools";
// import DeletedStudents from "./pages/DeletedStudents";
// import Profile from "./pages/Profile";
// import AuthHandler from "./components/AuthHandler";



// const role = localStorage.getItem("role");
// function App() {
//   return (
//     <BrowserRouter>
//        <AuthHandler /> 
//       <Routes>
//         <Route path="/" element={<LoginPage />} />
//         <Route path="/register" element={<Register />} />
        
//     {role === "ADMIN" && (
//       <Route path="/schools" element={<Schools />} />
//     )}

//     {(role === "ADMIN" || role === "SCHOOL") && (
//       <Route path="/students" element={<Students />} />
//     )}

//     {role === "STUDENT" && (
//       <Route path="/profile" element={<Profile />} />
//     )}

//         <Route
        
//           path="/dashboard"
          
//           element={
//             <ProtectedRoute>
//               <Dashboard />
              
//             </ProtectedRoute>
//           }
//         >
//             <Route
//     index
//     element={
//       <>
//         <DeletedSchools />
//         <DeletedStudents />
//       </>
//     }
//   />
          
//           <Route path="schools" element={<Schools />} />
//           <Route path="students" element={<Students />} />
//           <Route path="deleted-schools" element={<DeletedSchools />} />
//           <Route path="deleted-students" element={<DeletedStudents />} />
//         </Route>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Schools from "./pages/Schools";
import Students from "./pages/Students";
import LoginPage from "./pages/LoginPage";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import DeletedSchools from "./pages/DeletedSchools";
import DeletedStudents from "./pages/DeletedStudents";
import Profile from "./pages/Profile";
import AuthHandler from "./components/AuthHandler";

function App() {
  return (
    <BrowserRouter>
      <AuthHandler />

      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />

        {/* ✅ Protected Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          {/* ✅ ADMIN ONLY */}
          <Route path="schools" element={<Schools />} />
          <Route path="deleted-schools" element={<DeletedSchools />} />
          <Route path="deleted-students" element={<DeletedStudents />} />

          {/* ✅ ADMIN + SCHOOL */}
          <Route path="students" element={<Students />} />

          {/* ✅ STUDENT ONLY */}
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;