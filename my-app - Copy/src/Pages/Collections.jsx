// src/Pages/Collections.jsx
import React, { useContext, useEffect, useState, useMemo } from "react";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import ProductItem from "../components/ProductItem";
import SearchBar from "../components/SearchBar";

const Collections = () => {
  const { products, search, showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType, setSortType] = useState("relevant"); // relevant, low-high, high-low

  // Toggle category
  const toggleCategory = (e) => {
    const val = (e.target.value || "").toLowerCase();
    setCategory((prev) =>
      prev.includes(val) ? prev.filter((p) => p !== val) : [...prev, val]
    );
  };

  // Toggle subCategory
  const toggleSubCategory = (e) => {
    const val = (e.target.value || "").toLowerCase();
    setSubCategory((prev) =>
      prev.includes(val) ? prev.filter((p) => p !== val) : [...prev, val]
    );
  };

  // Filter products
  const computedFiltered = useMemo(() => {
    let productsCopy = Array.isArray(products) ? [...products] : [];

    // Search filtering
    if (showSearch && search.trim() !== "") {
      productsCopy = productsCopy.filter((item) =>
        (item.title || item.name || "").toLowerCase().includes(search.toLowerCase())
      );
    }

    // Category filtering
    if (category.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        category.includes((item.category || "").toLowerCase())
      );
    }

    // SubCategory/type filtering
    if (subCategory.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        subCategory.includes(
          ((item.subCategory || item.type || item.sub_category) || "").toLowerCase()
        )
      );
    }

    return productsCopy;
  }, [products, category, subCategory, search, showSearch]);

  // Sort products
  const sortProduct = (sourceList = computedFiltered, type = sortType) => {
    const list = Array.isArray(sourceList) ? [...sourceList] : [];

    const byPriceAsc = (a, b) => (Number(a.price) || 0) - (Number(b.price) || 0);
    const byPriceDesc = (a, b) => (Number(b.price) || 0) - (Number(a.price) || 0);

    let sorted;
    if (type === "low-high") sorted = list.sort(byPriceAsc);
    else if (type === "high-low") sorted = list.sort(byPriceDesc);
    else sorted = list; // relevant

    setFilterProducts(sorted);
  };

  useEffect(() => {
    sortProduct(computedFiltered, sortType);
  }, [computedFiltered, sortType]);

  return (
    <>
      <SearchBar />

      {/* Main wrapper */}
      <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 pb-10 border-t">
        {/* Filter Options */}
        <div className="min-w-60">
          <p
            onClick={() => setShowFilter(!showFilter)}
            className="my-2 text-xl flex items-center cursor-pointer gap-2"
          >
            FILTERS
            <img
              className={`h-3 sm:hidden ${showFilter ? "rotate-90" : ""}`}
              src={assets.dropdown_icon}
              alt="toggle"
            />
          </p>

          {/* Categories */}
          <div
            className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}
          >
            <p className="mb-3 text-sm font-medium">CATEGORIES</p>
            <div className="flex flex-col gap-2 text-sm font-light text-gray-700">
              {["Men", "Women", "Kids"].map((cat) => (
                <label key={cat} className="flex gap-2 items-center">
                  <input
                    className="w-3"
                    type="checkbox"
                    value={cat}
                    onChange={toggleCategory}
                    checked={category.includes(cat.toLowerCase())}
                  />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* SubCategories */}
          <div
            className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? "" : "hidden"} sm:block`}
          >
            <p className="mb-3 text-sm font-medium">TYPE</p>
            <div className="flex flex-col gap-5 text-sm font-light text-gray-700">
              {["Topwear", "Bottomwear", "Winterwear"].map((type) => (
                <label key={type} className="flex gap-2 items-center">
                  <input
                    className="w-3"
                    type="checkbox"
                    value={type}
                    onChange={toggleSubCategory}
                    checked={subCategory.includes(type.toLowerCase())}
                  />
                  {type}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Products */}
        <div className="flex-1">
          <div className="flex justify-between text-base sm:text-2xl mb-4">
            <Title text1={"ALL"} text2={"COLLECTIONS"} />
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
              className="border-2 border-gray-300 text-sm px-2"
            >
              <option value="relevant">Sort by: Relevant</option>
              <option value="low-high">Sort by: Low to High</option>
              <option value="high-low">Sort by: High to Low</option>
            </select>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6">
            {Array.isArray(filterProducts) && filterProducts.length > 0 ? (
              filterProducts.map((item) => (
                <ProductItem
                  key={item._id || item.id}
                  name={item.name || item.title}
                  id={item._id || item.id}
                  price={item.price}
                  image={Array.isArray(item.images) ? item.images : item.image}
                />
              ))
            ) : (
              <p className="text-center text-gray-500 col-span-full">
                No products found.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Collections;
