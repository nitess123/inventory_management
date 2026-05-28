import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useNavigate
} from "react-router-dom";

import { useState, useEffect } from "react";

// ======================
// REACT ICONS
// ======================
import {
  FaHome,
  FaTools,
  FaArrowDown,
  FaArrowUp,
  FaChartBar,
  FaSignOutAlt,
  FaUserCircle,
  FaBoxes,
  FaClipboardList
} from "react-icons/fa";

// ======================
// MAIN PAGES
// ======================
import Home from "./pages/Home";
import SparePart from "./pages/SparePart";
import StockIn from "./pages/StockIn";
import StockOut from "./pages/StockOut";

// ======================
// AUTH PAGES
// ======================
import Login from "./pages/Login";
import Register from "./pages/Register";

// ======================
// REPORT PAGES
// ======================
import SparePartReport from "./reports/Spareparts";
import StockInReport from "./reports/Stockin";
import StockOutReport from "./reports/Stockout";
import SummaryReport from "./reports/Summary";

// ======================
// LAYOUT COMPONENT
// ======================
function Layout() {

  const [showReports, setShowReports] = useState(false);

  const navigate = useNavigate();

  // ======================
  // CHECK LOGIN
  // ======================
  useEffect(() => {

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
    }

  }, [navigate]);

  // ======================
  // LOGOUT
  // ======================
  const handleLogout = () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");

  };

  // ======================
  // USER INFO
  // ======================
  const user = JSON.parse(localStorage.getItem("user"));

  // ======================
  // NAVBAR STYLE
  // ======================
  const linkStyle = ({ isActive }) =>

    isActive
      ? "flex items-center gap-2 bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold shadow"
      : "flex items-center gap-2 text-white hover:bg-white hover:text-blue-700 px-4 py-2 rounded-lg transition duration-300";

  // ======================
  // SIDEBAR STYLE
  // ======================
  const sidebarLink = ({ isActive }) =>

    isActive
      ? "flex items-center gap-3 bg-blue-600 px-4 py-3 rounded-lg font-semibold shadow"
      : "flex items-center gap-3 hover:bg-gray-700 px-4 py-3 rounded-lg transition";

  return (

    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* ================= NAVBAR ================= */}
      <nav className="bg-gradient-to-r from-blue-700 to-indigo-800 shadow-lg">

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex justify-between items-center h-20">

            {/* LOGO */}
            <h1 className="text-3xl font-bold text-white tracking-wide">
              SIMS
            </h1>

            {/* MENU */}
            <div className="flex items-center gap-4">

              <NavLink to="/" className={linkStyle}>
                <FaHome />
                Home
              </NavLink>

              <NavLink to="/sparepart" className={linkStyle}>
                <FaTools />
                Spare Part
              </NavLink>

              <NavLink to="/stockin" className={linkStyle}>
                <FaArrowDown />
                Stock In
              </NavLink>

              <NavLink to="/stockout" className={linkStyle}>
                <FaArrowUp />
                Stock Out
              </NavLink>

              {/* REPORT BUTTON */}
              <button
                onClick={() => setShowReports(!showReports)}
                className="flex items-center gap-2 bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200 transition"
              >
                <FaChartBar />
                Reports
              </button>

              {/* USER */}
              <div className="flex items-center gap-2 text-white font-semibold bg-blue-900 px-4 py-2 rounded-lg">

                <FaUserCircle className="text-xl" />

                {user?.username}

              </div>

              {/* LOGOUT */}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                <FaSignOutAlt />
                Logout
              </button>

            </div>

          </div>

        </div>

      </nav>

      {/* ================= BODY ================= */}
      <div className="flex flex-1">

        {/* ================= SIDEBAR ================= */}
        {showReports && (

          <aside className="w-72 bg-gray-900 text-white p-5 shadow-2xl">

            {/* TITLE */}
            <div className="mb-6 border-b border-gray-700 pb-4">

              <h2 className="text-2xl font-bold flex items-center gap-3">

                <FaClipboardList />

                Reports Menu

              </h2>

            </div>

            {/* LINKS */}
            <nav className="space-y-3">

              <NavLink
                to="/reports/stockout"
                className={sidebarLink}
              >
                <FaArrowUp />
                Stock Out Report
              </NavLink>

              <NavLink
                to="/reports/spareparts"
                className={sidebarLink}
              >
                <FaTools />
                Spare Part Report
              </NavLink>

              <NavLink
                to="/reports/stockin"
                className={sidebarLink}
              >
                <FaArrowDown />
                Stock In Report
              </NavLink>

              <NavLink
                to="/reports/summary"
                className={sidebarLink}
              >
                <FaBoxes />
                Summary Report
              </NavLink>

            </nav>

          </aside>

        )}

        {/* ================= MAIN CONTENT ================= */}
        <main className="flex-1 p-6 overflow-auto">

          <Routes>

            {/* ================= MAIN PAGES ================= */}
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/sparepart"
              element={<SparePart />}
            />

            <Route
              path="/stockin"
              element={<StockIn />}
            />

            <Route
              path="/stockout"
              element={<StockOut />}
            />

            {/* ================= REPORT PAGES ================= */}
            <Route
              path="/reports/spareparts"
              element={<SparePartReport />}
            />

            <Route
              path="/reports/stockin"
              element={<StockInReport />}
            />

            <Route
              path="/reports/stockout"
              element={<StockOutReport />}
            />

            <Route
              path="/reports/summary"
              element={<SummaryReport />}
            />

          </Routes>

        </main>

      </div>

    </div>
  );
}

// ======================
// MAIN APP
// ======================
function App() {

  return (

    <Router>

      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={<Register />}
        />

        {/* MAIN SYSTEM */}
        <Route
          path="/*"
          element={<Layout />}
        />

      </Routes>

    </Router>

  );
}

export default App;