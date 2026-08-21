import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const PRESET_COLORS = [
  { name: "Red", hex: "#EF4444" },
  { name: "Pink", hex: "#EC4899" },
  { name: "Blue", hex: "#3B82F6" },
  { name: "Navy", hex: "#1E3A8A" },
  { name: "Green", hex: "#10B981" },
  { name: "Yellow", hex: "#F59E0B" },
  { name: "Black", hex: "#18181B" },
  { name: "White", hex: "#FFFFFF" },
  { name: "Beige", hex: "#F5F5DC" },
  { name: "Maroon", hex: "#800000" },
  { name: "Gold", hex: "#D4AF37" },
  { name: "Purple", hex: "#8B5CF6" },
  { name: "Orange", hex: "#F97316" },
  { name: "Wine", hex: "#722F37" },
  { name: "Grey", hex: "#6B7280" }
];

const EditModal = ({ product, token, backendUrl, onClose, onRefresh }) => {
  const [name, setName] = useState(product.name || "");
  const [description, setDescription] = useState(product.description || "");
  const [price, setPrice] = useState(product.price || "");
  const [category, setCategory] = useState(product.category || "Office Wear");
  const [subCategory, setSubCategory] = useState(product.subCategory || "Burberry");
  const [sizes, setSizes] = useState(product.sizes || []);
  
  const initialColours = Array.isArray(product.colours) && product.colours.length > 0
    ? product.colours
    : product.colour
      ? [product.colour]
      : [];
  const [colours, setColours] = useState(initialColours);
  const [customColour, setCustomColour] = useState("");
  const [bestseller, setBestseller] = useState(product.bestseller || false);
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleSize = (s) => {
    setSizes((prev) =>
      prev.includes(s) ? prev.filter((i) => i !== s) : [...prev, s]
    );
  };

  const toggleColour = (cName) => {
    setColours((prev) =>
      prev.includes(cName)
        ? prev.filter((item) => item !== cName)
        : [...prev, cName]
    );
  };

  const handleAddCustomColour = (e) => {
    e.preventDefault();
    const trimmed = customColour.trim();
    if (trimmed && !colours.includes(trimmed)) {
      setColours((prev) => [...prev, trimmed]);
      setCustomColour("");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("id", product._id);
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("sizes", JSON.stringify(sizes));
      formData.append("colour", colours[0] || "");
      formData.append("colours", JSON.stringify(colours));
      formData.append("bestseller", bestseller);

      if (images.length > 0) {
        images.forEach((img) => {
          if (img) formData.append("images", img);
        });
      }

      const response = await axios.post(
        backendUrl + "/api/product/update",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            token
          }
        }
      );

      if (response.data.success) {
        toast.success("Product updated successfully!");
        onRefresh();
        onClose();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error("Failed to update product");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 my-8 max-h-[90vh] overflow-y-auto relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black font-bold text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold text-gray-800 mb-4 border-b pb-2">
          Edit Product Details
        </h2>

        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <div>
            <p className="text-sm font-medium mb-1">Current Images</p>
            <div className="flex gap-3 items-center flex-wrap">
              {product.image && product.image.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt=""
                  className="w-16 h-16 object-cover rounded border"
                />
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Replace Images (Optional - upload up to 4 new images):
            </p>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => setImages(Array.from(e.target.files).slice(0, 4))}
              className="text-xs mt-1"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Product Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded text-sm"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Description
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 border rounded text-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border rounded text-sm"
              >
                <option value="Office Wear">Office Wear</option>
                <option value="Daily Wear">Daily Wear</option>
                <option value="Festival Wear">Festival Wear</option>
                <option value="Bridal Wear">Bridal Wear</option>
                <option value="Suit">Suit</option>
                <option value="Kurti">Kurti</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-600 block mb-1">
                Sub Category
              </label>
              <select
                value={subCategory}
                onChange={(e) => setSubCategory(e.target.value)}
                className="w-full px-3 py-2 border rounded text-sm"
              >
                <option value="Burberry">Burberry</option>
                <option value="Cotton">Cotton</option>
                <option value="Organza">Organza</option>
                <option value="Silk">Silk</option>
                <option value="Georgette">Georgette</option>
                <option value="Linen">Linen</option>
                <option value="Twill">Twill</option>
                <option value="All">All</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Price (₹)
            </label>
            <input
              type="number"
              required
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className="w-40 px-3 py-2 border rounded text-sm"
            />
          </div>

          <div className="border p-3 rounded bg-gray-50/50">
            <label className="text-xs font-semibold text-gray-700 block mb-2">
              Color Varieties (Multi-select)
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {PRESET_COLORS.map((col) => {
                const isSelected = colours.includes(col.name);
                return (
                  <button
                    type="button"
                    key={col.name}
                    onClick={() => toggleColour(col.name)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                      isSelected
                        ? "border-black bg-black text-white shadow-sm"
                        : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/20"
                      style={{ backgroundColor: col.hex }}
                    />
                    {col.name}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-2 max-w-sm mb-2">
              <input
                type="text"
                value={customColour}
                onChange={(e) => setCustomColour(e.target.value)}
                placeholder="Add custom color..."
                className="px-3 py-1 border text-sm flex-1 rounded bg-white"
              />
              <button
                type="button"
                onClick={handleAddCustomColour}
                className="px-3 py-1 bg-gray-800 text-white text-xs rounded hover:bg-black"
              >
                + Add
              </button>
            </div>

            {colours.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="text-xs text-gray-500 font-medium">Selected:</span>
                {colours.map((c) => (
                  <span
                    key={c}
                    className="bg-pink-100 text-pink-800 text-xs px-2.5 py-0.5 rounded-full flex items-center gap-1 font-medium"
                  >
                    {c}
                    <button
                      type="button"
                      onClick={() => toggleColour(c)}
                      className="hover:text-red-600 font-bold ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-gray-600 block mb-1">
              Select Sizes
            </label>
            <div className="flex gap-2">
              {["S", "M", "L", "XL", "XXL"].map((sz) => (
                <button
                  type="button"
                  key={sz}
                  onClick={() => toggleSize(sz)}
                  className={`px-3 py-1 text-xs rounded border ${
                    sizes.includes(sz)
                      ? "bg-black text-white border-black"
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={bestseller}
              onChange={() => setBestseller((p) => !p)}
            />
            Add to Bestseller
          </label>

          <div className="flex justify-end gap-3 mt-4 border-t pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border text-sm rounded hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-black text-white text-sm rounded hover:bg-gray-800 disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditModal;
