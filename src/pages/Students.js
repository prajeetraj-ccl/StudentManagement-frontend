// import { useState } from "react";
// import API from "../api/axios";
// import useFetch from "../hooks/useFetch";
// import Table from "../components/Table";
// import SearchBar from "../components/SearchBar";
// import Pagination from "../components/Pagination";
// import useDebounce from "../hooks/useDebounce";

// const Students = () => {
//   const [page, setPage] = useState(1);
//   const [search, setSearch] = useState("");

//   const debouncedSearch = useDebounce(search, 500);

//   const { data, refetch } = useFetch("/students", {
//     page,
//     limit: 7,
//     search: debouncedSearch,
//   });

//   const [form, setForm] = useState({
//     name: "",
//     email: "",
//     age: "",
//     school_id: "",
//   });

//   const [editId, setEditId] = useState(null);

//   const handleSubmit = async () => {
//     if (!form.name || !form.email || !form.age || !form.school_id) {
//       alert("All fields required");
//       return;
//     }

//     if (editId) {
//       await API.put(`/students/${editId}`, form);
//     } else {
//       await API.post("/students", form);
//     }

//     setForm({ name: "", email: "", age: "", school_id: "" });
//     setEditId(null);
//     refetch();
//   };

//   const handleEdit = (row) => {
//     setForm(row);
//     setEditId(row.id);
//   };

//   const handleDelete = async (id) => {
//     if (!window.confirm("Delete student?")) return;

//     await API.delete(`/students/${id}`);
//     refetch();
//   };

//   return (
//     <div>
//       <h2>Students</h2>

//       <div className="search-container">
//         <SearchBar value={search} onChange={setSearch} />
//       </div>

//       <div className="form-row">
//         <input
//           placeholder="Name"
//           value={form.name}
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />
//         <input
//           placeholder="Email"
//           value={form.email}
//           onChange={(e) => setForm({ ...form, email: e.target.value })}
//         />
//         <input
//           placeholder="Age"
//           value={form.age}
//           onChange={(e) => setForm({ ...form, age: e.target.value })}
//         />
//         <input
//           placeholder="School ID"
//           value={form.school_id}
//           onChange={(e) =>
//             setForm({ ...form, school_id: e.target.value })
//           }
//         />

//         <button onClick={handleSubmit}>
//           {editId ? "Update" : "Add"}
//         </button>
//       </div>

//       <Table
//         columns={["id", "name", "email", "age", "school_id"]}
//         data={data}
//         onEdit={handleEdit}
//         onDelete={handleDelete}
//       />

//       <Pagination page={page} setPage={setPage} data={data} />
//     </div>
//   );
// };

// export default Students;
import { useState, useEffect } from "react";
import Table from "../components/Table";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import useDebounce from "../hooks/useDebounce";

const Students = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const [data, setData] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    school_id: "",
  });

  const [editId, setEditId] = useState(null);
const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
console.log("TOKEN SENT:", token);
  // ✅ FETCH DATA
 const fetchStudents = async () => {
  const token = localStorage.getItem("token");  // get token

  if (!token) {
    alert("Please login first");
    window.location.href = "/login";  // redirect to login
    return;
  }

  try {
    const query = new URLSearchParams({
      page,
      limit: 7,
      search: debouncedSearch,
    }).toString();

    const res = await fetch(`http://localhost:5000/students?${query}`, {
      headers: {
        Authorization: `Bearer ${token}`, // send token
      },
    });

    if (res.status === 401) {
      localStorage.clear(); // remove invalid token
      alert("Session expired. Please login again.");
      window.location.href = "/";
      return;
    }

    const result = await res.json();
    setData(result.data || []);
  } catch (err) {
    console.error("Fetch error:", err);
    setData([]);
  }
};
  useEffect(() => {
    fetchStudents();
  }, [page, debouncedSearch]);

  // ✅ CREATE / UPDATE
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.age || !form.school_id) {
      alert("All fields required");
      return;
    }

    try {
      const url = editId
        ? `http://localhost:5000/students/${editId}`
        : `http://localhost:5000/students`;

      const method = editId ? "PUT" : "POST";

      await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      setForm({ name: "", email: "", age: "", school_id: "" });
      setEditId(null);
      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Error saving data");
    }
  };

  // ✅ EDIT
  const handleEdit = (row) => {
    setForm(row);
    setEditId(row.id);
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete student?")) return;

    try {
      await fetch(`http://localhost:5000/students/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchStudents();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div>
      <h2>Students</h2>

      <div className="search-container">
        <SearchBar value={search} onChange={setSearch} />
      </div>

      <div className="form-row">
        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          placeholder="Age"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <input
          placeholder="School ID"
          value={form.school_id}
          onChange={(e) =>
            setForm({ ...form, school_id: e.target.value })
          }
        />

      {(role === "ADMIN" || role === "SCHOOL") && (
       <button onClick={handleSubmit}>
         {editId ? "Update" : "Add"}
       </button>
)}
      </div>

        <Table
      columns={["id", "name", "email", "age", "school_id"]}
      data={data}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />


      <Pagination page={page} setPage={setPage} data={data} />
    </div>
  );
};

export default Students;