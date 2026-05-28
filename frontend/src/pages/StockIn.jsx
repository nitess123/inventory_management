import { useState, useEffect } from "react";
import axios from "axios";

function StockIn() {

  const [formData, setFormData] = useState({
    SparePartID: "",
    StockInQuantity: "",
    StockInDate: ""
  });

  const [spareParts, setSpareParts] = useState([]);

  // GET SPARE PARTS (FOR DROPDOWN)
  useEffect(() => {
    axios.get("http://localhost:5000/spareparts")
      .then((res) => setSpareParts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post("http://localhost:5000/stockin", formData);

      alert("Stock In Saved Successfully");

      setFormData({
        SparePartID: "",
        StockInQuantity: "",
        StockInDate: ""
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-xl rounded-xl w-full max-w-lg p-8">

        <h2 className="text-3xl font-bold text-center text-green-600 mb-6">
          Stock In Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* SPARE PART SELECT */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Select Spare Part
            </label>

            <select
              name="SparePartID"
              value={formData.SparePartID}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">-- Select Spare Part --</option>

              {spareParts.map((item) => (
                <option
                  key={item.SparePartID}
                  value={item.SparePartID}
                >
                  {item.SparePartID} - {item.Name}
                </option>
              ))}

            </select>
          </div>

          {/* QUANTITY */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Stock In Quantity
            </label>

            <input
              type="number"
              name="StockInQuantity"
              value={formData.StockInQuantity}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* DATE */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Stock In Date
            </label>

            <input
              type="date"
              name="StockInDate"
              value={formData.StockInDate}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-green-500"
              required
            />
          </div>

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
          >
            Save Stock In
          </button>

        </form>

      </div>

    </div>
  );
}

export default StockIn;