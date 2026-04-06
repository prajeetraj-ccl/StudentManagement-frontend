import { Link, Outlet } from "react-router-dom";
 import "./dashboard.css";

const Dashboard = () => {
  return (
    <div className="dashboard">
      <div className="header">
        {/* <button className="profile-btn">Profile</button> */}

        <button
          className="logout-btn"
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
     
      <div className="sidebar">
        <h2>Admin App</h2>
        <Link to="">Dashboard</Link>
        <Link to="schools">Schools</Link>
        <Link to="students">Students</Link>
        {/* <Link to="deleted-schools">DeletedSchools</Link>
         <Link to="deleted-students">DeletedStudents</Link> */}
      </div>

      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

export default Dashboard;