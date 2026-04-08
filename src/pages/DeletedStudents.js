// import useFetch from "../hooks/useFetch";
// import API from "../api/axios";
// import Table from "../components/Table";

// const DeletedStudents = () => {
//   const { data, refetch } = useFetch("/students/deleted");

//   const handleRestore = async (id) => {
//     await API.put(`/students/restore/${id}`);
//     refetch();
//   };

//   return (
//     <div>
//       <h2>Deleted Students</h2>

//       <Table
//         columns={["id", "name", "email", "age", "school_id"]}
//         data={data}
//         onRestore={handleRestore}
//       />
//     </div>
//   );
// };

// export default DeletedStudents;
// import { useState, useEffect } from "react";
// import Table from "../components/Table";

// const DeletedStudents = () => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch deleted students
//   const fetchDeletedStudents = async () => {
//     setLoading(true);
//     setError(null);
//     try {
//       const response = await fetch("/students/deleted");
//       if (!response.ok) throw new Error("Failed to fetch deleted students");
//       const result = await response.json();
//       setData(result);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDeletedStudents();
//   }, []);

//   // Restore a deleted student
//   const handleRestore = async (id) => {
//     try {
//       const response = await fetch(`/students/restore/${id}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//       });
//       if (!response.ok) throw new Error("Failed to restore student");
//       fetchDeletedStudents(); // Refresh after restore
//     } catch (err) {
//       console.error(err.message);
//     }
//   };

//   if (loading) return <p>Loading deleted students...</p>;
//   if (error) return <p>Error: {error}</p>;

//   return (
//     <div>
//       <h2>Deleted Students</h2>
//       <Table
//         columns={["id", "name", "email", "age", "school_id"]}
//         data={data}
//         onRestore={handleRestore}
//       />
//     </div>
//   );
// };

// export default DeletedStudents;
import { useState, useEffect } from "react";
import Table from "../components/Table";

const DeletedStudents = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");

  // Fetch deleted students
  const fetchDeletedStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:5000/students/deleted", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDeletedStudents();
  }, []);

  // Restore a deleted student
  const handleRestore = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/students/restore/${id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text);
      }

      fetchDeletedStudents(); // refresh
    } catch (err) {
      console.error(err.message);
    }
  };

  if (loading) return <p>Loading deleted students...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Deleted Students</h2>
      <Table
        columns={["id", "name", "email", "age", "school_id"]}
        data={data}
        onRestore={handleRestore}
      />
    </div>
  );
};

export default DeletedStudents;