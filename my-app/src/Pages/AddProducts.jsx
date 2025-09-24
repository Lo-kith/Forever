import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const sidebarLinks = [
    { name: "Dashboard", path: "/", icon: "📊" },
    { name: "Overview", path: "/overview", icon: "📈" },
    { name: "Chat", path: "/chat", icon: "💬" },
    { name: "Add Product", path: "/add-products", icon: "➕" },
  ];

  const [product, setProduct] = useState({
    name: "",
    category: "",
    offerPrice: "",
    inStock: true,
    image: null, // store File object here
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    if (type === "file" && files && files[0]) {
      setProduct((prev) => ({
        ...prev,
        image: files[0],
      }));
    } else {
      setProduct((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("name", product.name);
      formData.append("category", product.category);
      formData.append("offerPrice", product.offerPrice);
      formData.append("inStock", product.inStock);
      if (product.image) formData.append("image", product.image);

      const res = await axios.post("http://localhost:5000/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("✅ Product added successfully!");
      navigate("/");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("❌ Failed to add product");
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <div className="flex items-center justify-between px-6 py-3 border-b bg-white">
        <img
          className="h-9"
          src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/dummyLogoColored.svg"
          alt="Logo"
        />
        <div className="flex items-center gap-5 text-gray-500">
          <p>Hi! Admin</p>
          <button className="border rounded-full text-sm px-4 py-1">Logout</button>
        </div>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="md:w-64 w-16 border-r border-gray-300 pt-4 flex flex-col">
          {sidebarLinks.map((item, index) => (
            <Link
              to={item.path}
              key={index}
              className={`flex items-center py-3 px-4 gap-3 ${
                location.pathname === item.path
                  ? "border-r-4 border-indigo-500 bg-indigo-50 text-indigo-600"
                  : "hover:bg-gray-100 text-gray-700"
              }`}
            >
              <span>{item.icon}</span>
              <p className="hidden md:block">{item.name}</p>
            </Link>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 py-10 flex flex-col justify-start">
          <div className="w-full md:p-10 p-4">
            <h2 className="pb-4 text-lg font-medium">Add New Product</h2>
            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded shadow-md w-full max-w-md"
            >
              <input
                type="text"
                name="name"
                placeholder="Product Name"
                value={product.name}
                onChange={handleChange}
                className="w-full border px-3 py-2 mb-3 rounded"
                required
              />
              <input
                type="text"
                name="category"
                placeholder="Category"
                value={product.category}
                onChange={handleChange}
                className="w-full border px-3 py-2 mb-3 rounded"
                required
              />
              <input
                type="number"
                name="offerPrice"
                placeholder="Price"
                value={product.offerPrice}
                onChange={handleChange}
                className="w-full border px-3 py-2 mb-3 rounded"
                required
              />

              <label className="block mb-3">
                <span className="text-gray-700">Upload Product Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleChange}
                  className="mt-1 block w-full"
                  required
                />
              </label>

              <label className="flex items-center mb-3 gap-2">
                <input
                  type="checkbox"
                  name="inStock"
                  checked={product.inStock}
                  onChange={handleChange}
                />
                In Stock
              </label>

              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
              >
                Add Product
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
