import { useEffect, useState } from "react";
import axios from "axios";

function Summary() {
  const [spareParts, setSpareParts] = useState([]);
  const [stockIn, setStockIn] = useState([]);
  const [stockOut, setStockOut] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/spareparts")
      .then((res) => setSpareParts(res.data));

    axios.get("http://localhost:5000/stockin")
      .then((res) => setStockIn(res.data));

    axios.get("http://localhost:5000/stockout")
      .then((res) => setStockOut(res.data));
  }, []);

  const totalSpareParts = spareParts.length;
  const totalStockIn = stockIn.reduce((sum, item) => sum + Number(item.StockInQuantity), 0);
  const totalStockOut = stockOut.reduce((sum, item) => sum + Number(item.StockOutQuantity), 0);

  return (
    <div className="p-6">

      <h2 className="text-3xl font-bold text-indigo-700 mb-6">
        Summary Report
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold">Spare Parts</h3>
          <p className="text-3xl text-blue-600">{totalSpareParts}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold">Total Stock In</h3>
          <p className="text-3xl text-green-600">{totalStockIn}</p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold">Total Stock Out</h3>
          <p className="text-3xl text-red-600">{totalStockOut}</p>
        </div>

      </div>
    </div>
  );
}

export default Summary;