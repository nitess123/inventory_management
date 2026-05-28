import axios from "axios";
import { useEffect, useState } from "react";

// ======================
// REACT ICONS
// ======================
import {
  FaPrint,
  FaDownload,
  FaCog,
  FaWhatsapp,
  FaEnvelope,
  FaTwitter,
  FaPaperPlane,
  FaSearch,
  FaCalendarDay,
  FaCalendarWeek,
  FaCalendarAlt
} from "react-icons/fa";

function StockOutReport() {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [showSend, setShowSend] = useState(false);

  // ======================
  // DATE FILTER
  // ======================
  const [dateFilter, setDateFilter] = useState("all");

  // ======================
  // FETCH DATA
  // ======================
  useEffect(() => {

    axios
      .get("http://localhost:5000/stockout")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));

  }, []);

  // ======================
  // FILTER DATA
  // ======================
  const filteredData = data.filter((item) => {

    // SEARCH FILTER
    const matchesSearch =
      item.Name?.toLowerCase().includes(search.toLowerCase()) ||
      item.StockOutID?.toString().includes(search);

    // DATE FILTER
    const today = new Date();
    const itemDate = new Date(item.StockOutDate);

    let matchesDate = true;

    // TODAY
    if (dateFilter === "today") {

      matchesDate =
        itemDate.toDateString() === today.toDateString();
    }

    // THIS WEEK
    else if (dateFilter === "week") {

      const firstDay = new Date();
      firstDay.setDate(today.getDate() - 7);

      matchesDate = itemDate >= firstDay;
    }

    // THIS MONTH
    else if (dateFilter === "month") {

      matchesDate =
        itemDate.getMonth() === today.getMonth() &&
        itemDate.getFullYear() === today.getFullYear();
    }

    // THIS YEAR
    else if (dateFilter === "year") {

      matchesDate =
        itemDate.getFullYear() === today.getFullYear();
    }

    return matchesSearch && matchesDate;

  });

  // ======================
  // FORMAT MESSAGE
  // ======================
  const formatMessage = () => {

    return filteredData
      .map(
        (item) =>
          `ID: ${item.StockOutID} | ${item.Name} | Qty: ${item.StockOutQuantity} | Total: ${item.StockOutTotalPrice}`
      )
      .join("\n");

  };

  // ======================
  // EMAIL
  // ======================
  const sendEmail = () => {

    const subject = "Stock Out Report";
    const body = encodeURIComponent(formatMessage());

    window.location.href =
      `mailto:?subject=${subject}&body=${body}`;

  };

  // ======================
  // WHATSAPP
  // ======================
  const sendWhatsApp = () => {

    const text = encodeURIComponent(formatMessage());

    window.open(
      `https://wa.me/?text=${text}`,
      "_blank"
    );

  };

  // ======================
  // X / TWITTER
  // ======================
  const sendX = () => {

    const text = encodeURIComponent(formatMessage());

    window.open(
      `https://twitter.com/intent/tweet?text=${text}`,
      "_blank"
    );

  };

  // ======================
  // PRINT
  // ======================
  const handlePrint = () => {

    window.print();

  };

  // ======================
  // DOWNLOAD CSV
  // ======================
  const handleDownload = () => {

    const headers =
      "ID,Spare Part,Quantity,Total Price\n";

    const rows = filteredData
      .map(
        (item) =>
          `${item.StockOutID},${item.Name},${item.StockOutQuantity},${item.StockOutTotalPrice}`
      )
      .join("\n");

    const csvContent = headers + rows;

    const blob = new Blob(
      [csvContent],
      { type: "text/csv" }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "stockout_report.csv";
    a.click();

  };

  // ======================
  // RESET SEARCH
  // ======================
  const handleReset = () => {

    setSearch("");
    setDateFilter("all");

  };

  return (

    <div className="min-h-screen bg-gray-100 p-6">

      {/* ================= HEADER ================= */}
      <div className="bg-white shadow-lg rounded-2xl p-6 mb-6">

        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">

          {/* TITLE */}
          <div>

            <h1 className="text-3xl font-bold text-blue-700">
              Stock Out Report
            </h1>

            <p className="text-gray-500 mt-1">
              Manage and share stock out reports easily
            </p>

          </div>

          {/* SEARCH + FILTER */}
          <div className="flex flex-col md:flex-row gap-3">

            {/* SEARCH */}
            <div className="relative">

              <FaSearch className="absolute top-3 left-3 text-gray-400" />

              <input
                type="text"
                placeholder="Search by ID or Name..."
                className="pl-10 pr-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none w-72"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            {/* DATE FILTER */}
            <div className="relative">

              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="border rounded-lg px-4 py-2 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
              >

                <option value="all">
                  📊 All Time
                </option>

                <option value="today">
                  📅 Today
                </option>

                <option value="week">
                  🗓 This Week
                </option>

                <option value="month">
                  📆 This Month
                </option>

                <option value="year">
                  📈 This Year
                </option>

              </select>

            </div>

          </div>

          {/* ACTION BUTTONS */}
          <div className="flex flex-wrap gap-3 relative">

            {/* SEND */}
            <button
              onClick={() => setShowSend(!showSend)}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg shadow"
            >
              <FaPaperPlane />
              Send
            </button>

            {/* SEND MENU */}
            {showSend && (

              <div className="absolute top-14 left-0 bg-white shadow-xl rounded-xl w-56 z-50 border">

                <button
                  onClick={sendEmail}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100"
                >
                  <FaEnvelope className="text-red-500" />
                  Send to Email
                </button>

                <button
                  onClick={sendWhatsApp}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100"
                >
                  <FaWhatsapp className="text-green-500" />
                  Send to WhatsApp
                </button>

                <button
                  onClick={sendX}
                  className="flex items-center gap-3 w-full px-4 py-3 hover:bg-gray-100"
                >
                  <FaTwitter className="text-blue-500" />
                  Share on X
                </button>

              </div>

            )}

            {/* PRINT */}
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow"
            >
              <FaPrint />
              Print
            </button>

            {/* DOWNLOAD */}
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg shadow"
            >
              <FaDownload />
              Download
            </button>

            {/* SETTINGS */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg shadow"
            >
              <FaCog />
              Settings
            </button>

            {/* SETTINGS MENU */}
            {showSettings && (

              <div className="absolute top-14 right-0 bg-white shadow-xl rounded-xl w-56 z-50 border">

                <button
                  className="block w-full text-left px-4 py-3 hover:bg-gray-100"
                >
                  Export PDF
                </button>

                <button
                  className="block w-full text-left px-4 py-3 hover:bg-gray-100"
                >
                  Column View
                </button>

                <button
                  onClick={handleReset}
                  className="block w-full text-left px-4 py-3 hover:bg-red-100 text-red-600"
                >
                  Reset Filters
                </button>

              </div>

            )}

          </div>

        </div>

      </div>

      {/* ================= TABLE ================= */}
      <div className="overflow-x-auto bg-white shadow-2xl rounded-2xl border">

        <table className="w-full text-sm text-left">

          {/* TABLE HEADER */}
          <thead className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white uppercase text-sm">

            <tr>

              <th className="px-6 py-4">
                ID
              </th>

              <th className="px-6 py-4">
                Spare Part
              </th>

              <th className="px-6 py-4 text-center">
                Quantity
              </th>

              <th className="px-6 py-4">
                Total Price
              </th>

              <th className="px-6 py-4">
                Date
              </th>

            </tr>

          </thead>

          {/* TABLE BODY */}
          <tbody>

            {filteredData.length > 0 ? (

              filteredData.map((item, index) => (

                <tr
                  key={item.StockOutID}
                  className={`border-b transition hover:bg-blue-50 ${
                    index % 2 === 0
                      ? "bg-white"
                      : "bg-gray-50"
                  }`}
                >

                  <td className="px-6 py-4 font-semibold text-gray-700">
                    #{item.StockOutID}
                  </td>

                  <td className="px-6 py-4 text-gray-700">
                    {item.Name}
                  </td>

                  <td className="px-6 py-4 text-center">

                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
                      {item.StockOutQuantity}
                    </span>

                  </td>

                  <td className="px-6 py-4 font-bold text-green-600">
                    ${item.StockOutTotalPrice}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {item.StockOutDate}
                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-500"
                >
                  No data found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default StockOutReport;