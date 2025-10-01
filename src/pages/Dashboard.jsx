import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Dashboard() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ dept_name: "", description: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const fetchDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data || []);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch. Logging out.");
      localStorage.removeItem("token");
      navigate("/");
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const addDept = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await API.post("/add-department", form);
      setForm({ dept_name: "", description: "" });
      fetchDepartments();
      alert("Department added");
    } catch (err) {
      console.error(err);
      alert((err.response?.data?.message || "Add failed"));
    } finally {
      setLoading(false);
    }
  };

  const delDept = async (id) => {
    if (!confirm("Delete this department?")) return;
    try {
      await API.delete(`/delete-department/${id}`);
      fetchDepartments();
      alert("Deleted");
    } catch (err) {
      console.error(err);
      alert((err.response?.data?.message || "Delete failed"));
    }
  };

  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <div className="max-w-5xl mx-auto">
        <header className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-indigo-600">Departments</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => { localStorage.removeItem("token"); navigate("/"); }}
              className="bg-red-500 text-white px-3 py-2 rounded-lg hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </header>

        <section className="bg-white p-6 rounded-lg shadow mb-6">
          <h3 className="font-semibold mb-3">➕ Add Department</h3>
          <form onSubmit={addDept} className="space-y-3">
            <input name="dept_name" value={form.dept_name} onChange={change} required
              className="w-full px-3 py-2 border rounded" placeholder="Department name" />
            <textarea name="description" value={form.description} onChange={change} required
              className="w-full px-3 py-2 border rounded" placeholder="Description" />
            <div>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700" disabled={loading}>
                {loading ? "Adding..." : "Add Department"}
              </button>
            </div>
          </form>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {departments.length === 0 && (
            <div className="col-span-full text-center text-gray-500">Loading...</div>
          )}

          {departments.map((d) => {
            const id = d._id || d.id || d._doc?._id;
            return (
              <div key={id || Math.random()} className="bg-white p-4 rounded shadow flex flex-col justify-between">
                <div>
                  <p className="text-lg font-semibold">{d.department}</p>
                  <p className="text-sm text-gray-600 mt-2">{d.description}</p>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <Link to={`/department/${id}`} className="text-indigo-600 font-medium">View</Link>
                  <button
                    onClick={() => delDept(id)}
                    className="ml-auto bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}
