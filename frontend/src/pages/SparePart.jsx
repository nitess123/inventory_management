import { useState, useEffect } from "react";
import axios from "axios";

function SparePart() {

  const [formData, setFormData] = useState({
    Name: "",
    Category: "",
    Quantity: "",
    UnitPrice: "",
    TotalPrice: 0
  });

  // AUTO CALCULATION (Quantity × UnitPrice)
  useEffect(() => {

    const qty = Number(formData.Quantity) || 0;
    const price = Number(formData.UnitPrice) || 0;

    setFormData((prev) => ({
      ...prev,
      TotalPrice: qty * price
    }));

  }, [formData.Quantity, formData.UnitPrice]);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  // SUBMIT FORM
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post("http://localhost:5000/spareparts", formData);

      alert("Spare Part Added Successfully");

      // RESET FORM
      setFormData({
        Name: "",
        Category: "",
        Quantity: "",
        UnitPrice: "",
        TotalPrice: 0
      });

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 flex items-center justify-center p-6">

      <div className="bg-white shadow-2xl rounded-2xl w-full max-w-lg p-8">

        {/* TITLE */}
        <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
          Spare Part Form
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* NAME */}
          <input
            type="text"
            name="Name"
            placeholder="Spare Part Name"
            value={formData.Name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          {/* CATEGORY */}
          <input
            type="text"
            name="Category"
            placeholder="Category"
            value={formData.Category}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          {/* QUANTITY */}
          <input
            type="number"
            name="Quantity"
            placeholder="Quantity"
            value={formData.Quantity}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          {/* UNIT PRICE */}
          <input
            type="number"
            name="UnitPrice"
            placeholder="Unit Price"
            value={formData.UnitPrice}
            onChange={handleChange}
            className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            required
          />

          {/* TOTAL PRICE (AUTO) */}
          <input
            type="number"
            name="TotalPrice"placeholder="tatalPrice"
            value={formData.TotalPrice}
            readOnly
            className="w-full border border-gray-300 p-3 rounded-lg bg-gray-100 cursor-not-allowed"
          />

          {/* BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition duration-300"
          >
            Save Spare Part
          </button>

        </form>

      </div>

    </div>
  );
}

export default SparePart;