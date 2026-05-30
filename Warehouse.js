import { useEffect, useState } from "react";
import axios from "axios";

export default function Warehouse() {

  const [warehouses, setWarehouses] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    warehouseName: "",
    warehouseLocation: ""
  });

  // FETCH
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/warehouses");
    setWarehouses(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // INPUT
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/warehouses/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/warehouses", form);
    }

    setForm({ warehouseName: "", warehouseLocation: "" });
    fetchData();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/warehouses/${id}`);
    fetchData();
  };

  // EDIT
  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.warehouseCode);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* TITLE */}
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Warehouse Management
      </h1>

      {/* FORM CARD */}
      <div className="bg-white p-4 md:p-6 rounded-lg shadow mb-6">

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >

          <input
            name="warehouseName"
            value={form.warehouseName}
            onChange={handleChange}
            placeholder="Warehouse Name"
            className="border p-3 rounded w-full"
          />

          <input
            name="warehouseLocation"
            value={form.warehouseLocation}
            onChange={handleChange}
            placeholder="Location"
            className="border p-3 rounded w-full"
          />

          <button
            className="md:col-span-2 bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
          >
            {editId ? "Update Warehouse" : "Add Warehouse"}
          </button>

        </form>
      </div>

      {/* TABLE WRAPPER (RESPONSIVE) */}
      <div className="bg-white p-2 md:p-4 rounded-lg shadow overflow-x-auto">

        <table className="w-full min-w-[500px]">

          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Name</th>
              <th>Location</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {warehouses.map((w) => (
              <tr key={w.warehouseCode} className="border-b">

                <td className="p-3">{w.warehouseName}</td>
                <td>{w.warehouseLocation}</td>

                <td className="flex gap-2 p-2">

                  <button
                    onClick={() => handleEdit(w)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(w.warehouseCode)}
                    className="bg-red-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}