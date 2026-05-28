import { useState, useEffect } from "react";
import axios from "axios";

function StockOut() {

  const [formData, setFormData] = useState({
    SparePartID: "",
    StockOutQuantity: "",
    StockOutUnitPrice: "",
    StockOutTotalPrice: 0,
    StockOutDate: ""
  });

  const [data, setData] = useState([]);
  const [spareParts, setSpareParts] = useState([]);
  const [editId, setEditId] = useState(null);

  // ======================
  // FETCH DATA
  // ======================
  const fetchData = () => {
    axios.get("http://localhost:5000/stockout")
      .then((res) => setData(res.data));
  };

  useEffect(() => {
    fetchData();

    axios.get("http://localhost:5000/spareparts")
      .then((res) => setSpareParts(res.data));

  }, []);

  // ======================
  // HANDLE INPUT CHANGE
  // ======================
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      const updated = { ...prev, [name]: value };

      const qty = Number(updated.StockOutQuantity) || 0;
      const price = Number(updated.StockOutUnitPrice) || 0;

      updated.StockOutTotalPrice = qty * price;

      return updated;
    });
  };

  // ======================
  // SELECT SPARE PART
  // ======================
  const handleSelectPart = (e) => {
    const id = e.target.value;

    setFormData((prev) => ({
      ...prev,
      SparePartID: id
    }));
  };

  // ======================
  // SUBMIT (CREATE + UPDATE)
  // ======================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId === null) {
      await axios.post("http://localhost:5000/stockout", formData);
      alert("Saved Successfully");
    } else {
      await axios.put(`http://localhost:5000/stockout/${editId}`, formData);
      alert("Updated Successfully");
      setEditId(null);
    }

    fetchData();

    setFormData({
      SparePartID: "",
      StockOutQuantity: "",
      StockOutUnitPrice: "",
      StockOutTotalPrice: 0,
      StockOutDate: ""
    });
  };

  // ======================
  // DELETE
  // ======================
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/stockout/${id}`);
    fetchData();
  };

  // ======================
  // READ / EDIT (FILL FORM)
  // ======================
  const handleEdit = (item) => {
    setEditId(item.StockOutID);

    setFormData({
      SparePartID: item.SparePartID,
      StockOutQuantity: item.StockOutQuantity,
      StockOutUnitPrice: item.StockOutUnitPrice,
      StockOutTotalPrice: item.StockOutTotalPrice,
      StockOutDate: item.StockOutDate
    });
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-5xl mx-auto bg-white p-8 rounded-2xl shadow-xl">

        <h2 className="text-3xl font-bold text-blue-600 mb-6">
          Stock Out System
        </h2>

        {/* ================= FORM ================= */}
        <form onSubmit={handleSubmit} className="grid gap-4 mb-10">

          <select
            value={formData.SparePartID}
            onChange={handleSelectPart}
            className="border p-3 rounded"
            required
          >
            <option value="">Select Spare Part</option>

            {spareParts.map((p) => (
              <option key={p.SparePartID} value={p.SparePartID}>
                {p.SparePartID} - {p.Name}
              </option>
            ))}
          </select>

          <input
            type="number"
            name="StockOutQuantity"
            placeholder="Quantity"
            value={formData.StockOutQuantity}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="number"
            name="StockOutUnitPrice"
            placeholder="Unit Price"
            value={formData.StockOutUnitPrice}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="number"
            value={formData.StockOutTotalPrice}
            readOnly
            className="border p-3 rounded bg-gray-100"
          />

          <input
            type="date"
            name="StockOutDate"
            value={formData.StockOutDate}
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <button className={`p-3 rounded text-white ${
            editId ? "bg-green-600" : "bg-blue-600"
          }`}>
            {editId ? "Update" : "Save"}
          </button>

        </form>

        {/* ================= TABLE ================= */}
        <table className="w-full border bg-white">

          <thead className="bg-blue-600 text-white">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Spare Part</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Unit Price</th>
              <th className="p-2">Total</th>
              <th className="p-2">Date</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data.map((item) => (
              <tr key={item.StockOutID} className="text-center border-b">

                <td className="p-2">{item.StockOutID}</td>
                <td className="p-2">{item.Name}</td>
                <td className="p-2">{item.StockOutQuantity}</td>
                <td className="p-2">{item.StockOutUnitPrice}</td>
                <td className="p-2">{item.StockOutTotalPrice}</td>
                <td className="p-2">{item.StockOutDate}</td>

                <td className="p-2 flex gap-2 justify-center">

                  {/* READ / EDIT */}
                  <button
                    onClick={() => handleEdit(item)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  {/* DELETE */}
                  <button
                    onClick={() => handleDelete(item.StockOutID)}
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
}

export default StockOut;