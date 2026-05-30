import { useEffect, useState } from "react";
import axios from "axios";

export default function Transaction() {

  const [transactions, setTransactions] = useState([]);
  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    productCode: "",
    warehouseCode: "",
    transactionDate: "",
    quantityMoved: "",
    transactionType: ""
  });

  // FETCH DATA
  const fetchData = async () => {
    const trx = await axios.get("http://localhost:5000/transactions");
    const prod = await axios.get("http://localhost:5000/products");
    const wh = await axios.get("http://localhost:5000/warehouses");

    setTransactions(trx.data);
    setProducts(prod.data);
    setWarehouses(wh.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`http://localhost:5000/transactions/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post("http://localhost:5000/transactions", form);
    }

    setForm({
      productCode: "",
      warehouseCode: "",
      transactionDate: "",
      quantityMoved: "",
      transactionType: ""
    });

    fetchData();
  };

  // DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/transactions/${id}`);
    fetchData();
  };

  // EDIT
  const handleEdit = (item) => {
    setForm(item);
    setEditId(item.transactionID);
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-4">Stock Transactions</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4 bg-white p-4 shadow">

        <select name="productCode" value={form.productCode} onChange={handleChange}>
          <option>Select Product</option>
          {products.map(p => (
            <option key={p.productCode} value={p.productCode}>
              {p.productName}
            </option>
          ))}
        </select>

        <select name="warehouseCode" value={form.warehouseCode} onChange={handleChange}>
          <option>Select Warehouse</option>
          {warehouses.map(w => (
            <option key={w.warehouseCode} value={w.warehouseCode}>
              {w.warehouseName}
            </option>
          ))}
        </select>

        <input type="date" name="transactionDate" value={form.transactionDate} onChange={handleChange} />
        <input name="quantityMoved" value={form.quantityMoved} onChange={handleChange} placeholder="Quantity" />

        <select name="transactionType" value={form.transactionType} onChange={handleChange}>
          <option value="">Type</option>
          <option value="IN">IN</option>
          <option value="OUT">OUT</option>
        </select>

        <button className="col-span-2 bg-blue-600 text-white p-2">
          {editId ? "Update" : "Add"}
        </button>

      </form>

      {/* TABLE */}
      <table className="w-full mt-6 bg-white shadow">

        <thead>
          <tr className="bg-gray-200">
            <th>Product</th>
            <th>Warehouse</th>
            <th>Date</th>
            <th>Qty</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map(t => (
            <tr key={t.transactionID}>

              <td>{t.productCode}</td>
              <td>{t.warehouseCode}</td>
              <td>{t.transactionDate}</td>
              <td>{t.quantityMoved}</td>
              <td>{t.transactionType}</td>

              <td>
                <button onClick={() => handleEdit(t)} className="bg-yellow-500 px-2">Edit</button>
                <button onClick={() => handleDelete(t.transactionID)} className="bg-red-500 px-2">Delete</button>
              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}