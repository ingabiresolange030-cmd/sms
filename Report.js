import { useEffect, useState } from "react";
import axios from "axios";

export default function Report() {

  const [products, setProducts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [warehouses, setWarehouses] = useState([]);

  const fetchData = async () => {
    try {

      const productRes = await axios.get("http://localhost:5000/products");
      const warehouseRes = await axios.get("http://localhost:5000/warehouses");
      const transactionRes = await axios.get("http://localhost:5000/report"); // FIXED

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

  const totalStock = products.reduce(
    (total, item) => total + Number(item.quantityInStock),
    0
  );

  const totalValue = products.reduce(
    (total, item) =>
      total + item.quantityInStock * item.unitPrice,
    0
  );

  const totalIn = transactions
    .filter(t => t.transactionType === "IN")
    .reduce((t, x) => t + Number(x.quantityMoved), 0);

  const totalOut = transactions
    .filter(t => t.transactionType === "OUT")
    .reduce((t, x) => t + Number(x.quantityMoved), 0);

  const printReport = () => window.print();

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="bg-white p-8 rounded shadow-lg max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="flex justify-between mb-8">

          <div>
            <h1 className="text-4xl font-bold">Warehouse Report</h1>
            <p className="text-gray-500">Inventory & Transaction Summary</p>
          </div>

          <button
            onClick={printReport}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Print
          </button>

        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-10">

          <div className="bg-blue-100 p-4 rounded">
            Products: {products.length}
          </div>

          <div className="bg-green-100 p-4 rounded">
            Warehouses: {warehouses.length}
          </div>

          <div className="bg-yellow-100 p-4 rounded">
            Total Stock: {totalStock}
          </div>

          <div className="bg-purple-100 p-4 rounded">
            {new Intl.NumberFormat("en-RW", {
              style: "currency",
              currency: "RWF",
              maximumFractionDigits: 0
            }).format(totalValue)}
          </div>

        </div>

        {/* STOCK IN / OUT */}
        <div className="grid grid-cols-2 gap-6 mb-10">

          <div className="bg-green-50 p-6 border">
            <h2>Stock IN</h2>
            <p className="text-4xl">{totalIn}</p>
          </div>

          <div className="bg-red-50 p-6 border">
            <h2>Stock OUT</h2>
            <p className="text-4xl">{totalOut}</p>
          </div>

        </div>

        {/* TRANSACTIONS TABLE */}
        <table className="w-full border">

          <thead className="bg-gray-200">
            <tr>
              <th>Product</th>
              <th>Warehouse</th>
              <th>Qty</th>
              <th>Type</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {transactions.map(t => (
              <tr key={t.transactionID} className="text-center border">

                <td>{t.productName}</td>
                <td>{t.warehouseName}</td>
                <td>{t.quantityMoved}</td>
                <td>{t.transactionType}</td>
                <td>{t.transactionDate?.split("T")[0]}</td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}