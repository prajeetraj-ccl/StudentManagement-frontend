// import { Link, Outlet } from "react-router-dom";
//  import "./dashboard.css";

// const Dashboard = () => {
//   return (
//     <div className="dashboard">
//       <div className="header">
//         {/* <button className="profile-btn">Profile</button> */}

//         <button
//           className="logout-btn"
//           onClick={() => {
//             localStorage.removeItem("token");
//             window.location.href = "/";
//           }}
//         >
//           Logout
//         </button>
//       </div>

//       <div className="sidebar">
//         <h2>Student   App</h2>
//         <Link to="">Dashboard</Link>
//         <Link to="schools">Schools</Link>
//         <Link to="students">Students</Link>
//         {/* <Link to="deleted-schools">DeletedSchools</Link>
//          <Link to="deleted-students">DeletedStudents</Link> */}
//       </div>

//       <div className="content">
//         <Outlet />
//       </div>
//     </div>
//   );
// };

// export default Dashboard;

import { Link, Outlet } from "react-router-dom";
import "./dashboard.css";

const Dashboard = () => {
  const role = localStorage.getItem("role");

  return (
    <div className="dashboard">
      <div className="header">
        <button
          className="logout-btn"
          onClick={() => {
            localStorage.clear();
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>

      <div className="sidebar">
        <h2>Student App</h2>

        {/* ✅ ADMIN */}
        {role === "ADMIN" && (
          <>
            <Link to="schools">Schools</Link>
            <Link to="students">Students</Link>
            <Link to="deleted-schools">Deleted Schools</Link>
            <Link to="deleted-students">Deleted Students</Link>
          </>
        )}

        {/* ✅ SCHOOL */}
        {role === "SCHOOL" && (
          <>
            <Link to="students">Students</Link>
          </>
        )}

        {/* ✅ STUDENT */}
        {role === "STUDENT" && (
          <>
            <Link to="profile">My Profile</Link>
          </>
        )}
      </div>

      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;