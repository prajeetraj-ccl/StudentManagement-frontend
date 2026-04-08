// import useFetch from "../hooks/useFetch";
// import API from "../api/axios";
// import Table from "../components/Table";

// const DeletedSchools = () => {
//   const { data, refetch } = useFetch("/schools/deleted");

//   const handleRestore = async (id) => {
//     await API.put(`/schools/restore/${id}`);
//     refetch();
//   };

//   return (
//     <div>
//       <h2>Deleted Schools</h2>

//       <Table
//         columns={["id", "name", "address"]}
//         data={data}
//         onRestore={handleRestore}
//       />
//     </div>
//   );
// };

// export default DeletedSchools;
// 
import { useState, useEffect } from "react";
import Table from "../components/Table";

const DeletedSchools = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");

  // Fetch deleted schools
  const fetchDeletedSchools = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:5000/schools/deleted", {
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
    fetchDeletedSchools();
  }, []);

  // Restore school
  const handleRestore = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/schools/restore/${id}`,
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

      fetchDeletedSchools(); // refresh
    } catch (err) {
      console.error(err.message);
    }
  };

  if (loading) return <p>Loading deleted schools...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Deleted Schools</h2>
      <Table
        columns={["id", "name", "address"]}
        data={data}
        onRestore={handleRestore}
      />
    </div>
  );
};

export default DeletedSchools;