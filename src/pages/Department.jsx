import React, { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API from "../api/axios";

export default function Department() {
  const { id } = useParams();
  const [dept, setDept] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchOne = async () => {
    try {
      const res = await API.get(`/department/${id}`);
      setDept(res.data || res.data?.department || null);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch department");
      if (err.response?.status === 401) {
        localStorage.removeItem("token");
        navigate("/");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOne();
  }, [id]);

  const handleDelete = async () => {
    if (!confirm("Delete this department?")) return;
    try {
      await API.delete(`/delete-department/${id}`);
      alert("Deleted");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  if (!dept) return <div className="min-h-screen flex items-center justify-center">Department not found.</div>;

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-indigo-600">{dept.department}</h1>
            <p className="text-gray-700 mt-2">{dept.description}</p>
          </div>
          <div className="flex flex-col gap-2">
            <button onClick={handleDelete} className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">Delete</button>
            <Link to="/dashboard" className="text-sm text-gray-600">Back</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
