import { useState, useEffect } from "react";
import Table from "../components/Table";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

const Schools = () => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 7;

  const [data, setData] = useState([]);

  const [form, setForm] = useState({
    name: "",
    address: "",
  });

  const [editId, setEditId] = useState(null);
const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  // ✅ FETCH SCHOOLS
  const fetchSchools = async () => {
    try {
      const query = new URLSearchParams({
        page,
        limit,
        search,
      }).toString();

      const res = await fetch(
        `http://localhost:5000/schools?${query}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await res.json();
      // setData(result || []);
      console.log("RESULT ", result);
      setData(result);
    } catch (err) {
      console.error("Fetch error:", err);
      setData([]);
    }
  };

  useEffect(() => {
    fetchSchools();
  }, [search, page]);

  // ✅ CREATE / UPDATE
  const handleSubmit = async () => {
    if (!form.name || !form.address) {
      alert("All fields required");
      return;
    }

    try {
      const url = editId
        ? `http://localhost:5000/schools/${editId}`
        : `http://localhost:5000/schools`;

      const method = editId ? "PUT" : "POST";

      await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(form),
      });

      setForm({ name: "", address: "" });
      setEditId(null);
      fetchSchools();
    } catch (err) {
      console.error(err);
      alert("Error saving data");
    }
  };

  // ✅ EDIT
  const handleEdit = (row) => {
    setForm({
      name: row.name,
      address: row.address,
    });
    setEditId(row.id);
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this school?")) return;

    try {
      await fetch(`http://localhost:5000/schools/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchSchools();
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  return (
    <div>
      <h2>Schools</h2>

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
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

      {role === "ADMIN" && (
     <button onClick={handleSubmit}>
      {editId ? "Update" : "Add"}
    </button>
)}
      </div>

     <Table
       columns={["id", "name", "address"]}
       data={data}
       onEdit={role === "ADMIN" ? handleEdit : null}
       onDelete={role === "ADMIN" ? handleDelete : null}
/>

      <Pagination page={page} setPage={setPage} data={data} />
    </div>
  );
};

export default Schools;