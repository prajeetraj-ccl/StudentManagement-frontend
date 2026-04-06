import useFetch from "../hooks/useFetch";
import API from "../api/axios";
import Table from "../components/Table";

const DeletedStudents = () => {
  const { data, refetch } = useFetch("/students/deleted");

  const handleRestore = async (id) => {
    await API.put(`/students/restore/${id}`);
    refetch();
  };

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