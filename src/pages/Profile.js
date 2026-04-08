import { useEffect, useState } from "react";

const Profile = () => {
  const [data, setData] = useState(null);
  const token = localStorage.getItem("token");

const fetchProfile = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    window.location.href = "/";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/students/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // ✅ handle 401
    if (res.status === 401) {
      localStorage.clear();
      window.location.href = "/";
      return;
    }

    const text = await res.text();

    // ✅ check empty response
    if (!text) {
      throw new Error("Empty response from server");
    }

    const result = JSON.parse(text);

    setData(result);
  } catch (err) {
    console.error("PROFILE ERROR:", err);
  }
};

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>My Profile</h2>

      <p><b>ID:</b> {data.id}</p>
      <p><b>Name:</b> {data.name}</p>
      <p><b>Email:</b> {data.email}</p>
      <p><b>Age:</b> {data.age}</p>
      <p><b>School ID:</b> {data.school_id}</p>
    </div>
  );
};

export default Profile;