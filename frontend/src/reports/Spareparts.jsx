import { useEffect, useState } from "react";
import axios from "axios";

function Spareparts() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/spareparts")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-blue-700 mb-6">
        Spare Part Report
      </h2>

      <div className="overflow-x-auto bg-white shadow rounded-xl">
        <table className="w-full border-collapse">
          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Category</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Unit Price</th>
              <th className="p-3">Total Price</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.SparePartID} className="border-b">
                <td className="p-3">{item.SparePartID}</td>
                <td className="p-3">{item.Name}</td>
                <td className="p-3">{item.Category}</td>
                <td className="p-3">{item.Quantity}</td>
                <td className="p-3">{item.UnitPrice}</td>
                <td className="p-3">{item.TotalPrice}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Spareparts;