import { useEffect, useState } from "react";
import axios from "axios";

export default function Product() {

  const [products, setProducts] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    productName: "",
    category: "",
    quantityInStock: "",
    unitPrice: "",
    supplierName: "",
    dateReceived: ""
  });

  // FETCH
  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/products/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/products", form);
    }

    setForm({
      productName: "",
      category: "",
      quantityInStock: "",
      unitPrice: "",
      supplierName: "",
      dateReceived: ""
    });

    fetchProducts();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/products/${id}`);
    fetchProducts();
  };

  // EDIT
  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.productCode);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* TITLE */}
      <h1 className="text-2xl md:text-3xl font-bold mb-6">
        Product Management
      </h1>

      {/* FORM CARD */}
      <div className="bg-white p-4 md:p-6 rounded-lg shadow mb-6">

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >

          <input
            name="productName"
            value={form.productName}
            onChange={handleChange}
            placeholder="Product Name"
            className="border p-3 rounded w-full"
          />

          <input
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Category"
            className="border p-3 rounded w-full"
          />

          <input
            name="quantityInStock"
            value={form.quantityInStock}
            onChange={handleChange}
            placeholder="Quantity"
            className="border p-3 rounded w-full"
          />

          <input
            name="unitPrice"
            value={form.unitPrice}
            onChange={handleChange}
            placeholder="Unit Price"
            className="border p-3 rounded w-full"
          />

          <input
            name="supplierName"
            value={form.supplierName}
            onChange={handleChange}
            placeholder="Supplier"
            className="border p-3 rounded w-full"
          />

          <input
            type="date"
            name="dateReceived"
            value={form.dateReceived}
            onChange={handleChange}
            className="border p-3 rounded w-full"
          />

          <button
            className="md:col-span-2 bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
          >
            {editId ? "Update Product" : "Add Product"}
          </button>

        </form>
      </div>

      {/* TABLE WRAPPER (IMPORTANT FOR RESPONSIVE) */}
      <div className="bg-white p-2 md:p-4 rounded-lg shadow overflow-x-auto">

        <table className="w-full min-w-[700px]">

          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3">Name</th>
              <th>Category</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Supplier</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.productCode} className="border-b">

                <td className="p-3">{p.productName}</td>
                <td>{p.category}</td>
                <td>{p.quantityInStock}</td>
                <td>{p.unitPrice}</td>
                <td>{p.supplierName}</td>
                <td>{p.dateReceived}</td>

                <td className="flex gap-2 p-2">

                  <button
                    onClick={() => handleEdit(p)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded text-sm"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p.productCode)}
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