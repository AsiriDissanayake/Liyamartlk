import { useState } from "react";
import emailjs from "emailjs-com";

function ProductCard({ name, price, image, description }) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    customerName: "",
    address: "",
    nic: "",
    phone1: "",
    phone2: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const templateParams = {
      product_name: name,
      product_price: price,
      product_description: description,
      customer_name: formData.customerName,
      address: formData.address,
      nic: formData.nic,
      phone1: formData.phone1,
      phone2: formData.phone2
    };

    emailjs
      .send(
        "service_w3g79ys",
        "template_adts0e5",
        templateParams,
        "8hVa7NrZi6QGfCg-m"
      )
      .then(
        (res) => {
          alert("Order sent successfully!");
          setShowForm(false);
          setFormData({
            customerName: "",
            address: "",
            nic: "",
            phone1: "",
            phone2: ""
          });
        },
        (err) => {
          alert("Failed to send order. Try again.");
          console.error(err);
        }
      );
  };

  return (
    <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
      {/* Image */}
      <img
        src={image}
        alt={name}
        className="w-full h-64 object-cover rounded-md mb-4 transition-transform duration-300 ease-in-out transform hover:scale-110"
      />
      <h3 className="text-lg font-bold">{name}</h3>
      <p className="text-green-700 font-semibold mt-2">{price}</p>
      {description && (
        <p className="text-gray-600 mt-2 mb-4 whitespace-pre-line">{description}</p>
      )}

      {/* Buy Now Button */}
      <button
        onClick={() => setShowForm(true)}
        className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
      >
        Buy Now
      </button>

      {/* Form Modal */}
      {showForm && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
          onClick={() => setShowForm(false)}
        >
          <form
            className="bg-white p-6 rounded shadow-lg w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSubmit}
          >
            <h3 className="text-xl font-bold mb-4">Order {name}</h3>

            <input
              type="text"
              name="customerName"
              placeholder="Full Name"
              value={formData.customerName}
              onChange={handleChange}
              required
              className="w-full mb-2 p-2 border rounded"
            />
            <input
              type="text"
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full mb-2 p-2 border rounded"
            />
            <input
              type="text"
              name="nic"
              placeholder="NIC"
              value={formData.nic}
              onChange={handleChange}
              required
              className="w-full mb-2 p-2 border rounded"
            />
            <input
              type="text"
              name="phone1"
              placeholder="Phone Number 1"
              value={formData.phone1}
              onChange={handleChange}
              required
              className="w-full mb-2 p-2 border rounded"
            />
            <input
              type="text"
              name="phone2"
              placeholder="Phone Number 2 (Optional)"
              value={formData.phone2}
              onChange={handleChange}
              className="w-full mb-4 p-2 border rounded"
            />

            <button
              type="submit"
              className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800 w-full"
            >
              Submit Order
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default ProductCard;
