import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {

  const [products, setProducts] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [transactions, setTransactions] = useState([]);

  // FETCH DATA
  const fetchData = async () => {
    try {
      const productRes = await axios.get("http://localhost:5000/products");
      const warehouseRes = await axios.get("http://localhost:5000/warehouses");
      const transactionRes = await axios.get("http://localhost:5000/transactions");

      setProducts(productRes.data);
      setWarehouses(warehouseRes.data);
      setTransactions(transactionRes.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // TOTAL STOCK VALUE
  const totalStockValue = products.reduce(
    (total, item) =>
      total + item.quantityInStock * item.unitPrice,
    0
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800">
          Warehouse Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Stock management system
        </p>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Products</h2>
          <p className="text-3xl font-bold">{products.length}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Warehouses</h2>
          <p className="text-3xl font-bold">{warehouses.length}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-gray-500">Transactions</h2>
          <p className="text-3xl font-bold">{transactions.length}</p>
        </div>

      </div>

      {/* TOTAL VALUE */}
      <div className="bg-white mt-8 p-6 rounded-xl shadow">
        <h2 className="text-2xl font-bold mb-2">
          Total Inventory Value
        </h2>

        <p className="text-4xl font-bold text-green-600">
          {new Intl.NumberFormat("en-RW", {
            style: "currency",
            currency: "RWF",
            maximumFractionDigits: 0
          }).format(totalStockValue)}
        </p>
      </div>

    </div>
  );
}