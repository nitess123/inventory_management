function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-3xl text-center">

        {/* TITLE */}
        <h1 className="text-5xl font-bold text-blue-700 mb-4">
          SIMS
        </h1>

        <p className="text-gray-600 text-lg mb-10">
          Stock Inventory Management System
        </p>

        {/* CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          <div className="bg-blue-600 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <h2 className="text-2xl font-bold">Spare Parts</h2>
            <p className="text-sm mt-2">Manage all spare parts</p>
          </div>

          <div className="bg-green-600 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <h2 className="text-2xl font-bold">Stock In</h2>
            <p className="text-sm mt-2">Incoming stock records</p>
          </div>

          <div className="bg-red-600 text-white p-6 rounded-xl shadow-lg hover:scale-105 transition">
            <h2 className="text-2xl font-bold">Stock Out</h2>
            <p className="text-sm mt-2">Outgoing stock records</p>
          </div>

        </div>

        {/* FOOTER */}
        <p className="text-gray-400 mt-10 text-sm">
          © 2026 SIMS - Smart Inventory System
        </p>

      </div>

    </div>
  );
}

export default Home;