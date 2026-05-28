import { useEffect, useState } from "react";
import axios from "axios";

function Stockin() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/stockin")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-green-700 mb-6">
        Stock In Report
      </h2>

      <div className="overflow-x-auto bg-white shadow rounded-xl">
        <table className="w-full border-collapse">
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Spare Part</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Date</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.StockInID} className="border-b">
                <td className="p-3">{item.StockInID}</td>
                <td className="p-3">{item.Name}</td>
                <td className="p-3">{item.StockInQuantity}</td>
                <td className="p-3">{item.StockInDate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Stockin;