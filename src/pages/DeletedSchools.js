import useFetch from "../hooks/useFetch";
import API from "../api/axios";
import Table from "../components/Table";

const DeletedSchools = () => {
  const { data, refetch } = useFetch("/schools/deleted");

  const handleRestore = async (id) => {
    await API.put(`/schools/restore/${id}`);
    refetch();
  };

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