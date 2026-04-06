import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Schools from "./pages/Schools";
import Students from "./pages/Students";
import LoginPage from "./pages/LoginPage";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";
import DeletedSchools from "./pages/DeletedSchools";
import DeletedStudents from "./pages/DeletedStudents";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<Register />} />
        

        <Route
        
          path="/dashboard"
          
          element={
            <ProtectedRoute>
              <Dashboard />
              
            </ProtectedRoute>
          }
        >
            <Route
    index
    element={
      <>
        <DeletedSchools />
        <DeletedStudents />
      </>
    }
  />
          
          <Route path="schools" element={<Schools />} />
          <Route path="students" element={<Students />} />
          <Route path="deleted-schools" element={<DeletedSchools />} />
          <Route path="deleted-students" element={<DeletedStudents />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;