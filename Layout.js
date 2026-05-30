import { Outlet, Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Warehouse,
  ArrowLeftRight,
  LogOut
} from "lucide-react";

export default function Layout() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* SIDEBAR */}
      <div className="w-64 bg-gray-900 text-white p-5">

        <h1 className="text-2xl font-bold mb-8">
          Stock System
        </h1>

        <nav className="space-y-4">

          <Link to="/dashboard" className="flex items-center gap-2">
            <LayoutDashboard size={18} /> Dashboard
          </Link>

          <Link to="/products" className="flex items-center gap-2">
            <Package size={18} /> Products
          </Link>

          <Link to="/warehouses" className="flex items-center gap-2">
            <Warehouse size={18} /> Warehouses
          </Link>

          <Link to="/transactions" className="flex items-center gap-2">
            <ArrowLeftRight size={18} /> Transactions
          </Link>
          <Link to="/report" className="flex items-center gap-2">
            <ArrowLeftRight size={18} /> All Report
          </Link>

        </nav>

        <button
          onClick={logout}
          className="mt-10 text-red-400 flex items-center gap-2"
        >
          <LogOut size={18} /> Logout
        </button>

      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6">
        <Outlet />
      </div>

    </div>
  );
}