import React, { useContext, useEffect, useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  const id = productId;
  const location = useLocation();
  const { products, addToCart } = useContext(ShopContext);

  const [productData, setProductData] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    if (!id || !Array.isArray(products) || products.length === 0) {
      return;
    }

    const product = products.find((item) => String(item._id) === String(id));
    if (product) {
      setProductData(product);
      setMainImage(product.image?.[0] || "");
      setSize("");
    } else {
      setProductData(undefined);
      setMainImage("");
      setSize("");
    }

    window.scrollTo(0, 0);
  }, [id, products, location.pathname]);

  if (!Array.isArray(products) || products.length === 0) {
    return <div className="p-8 text-sm text-gray-500">Loading product…</div>;
  }

  if (productData === undefined) {
    return (
      <div className="p-8 text-red-600">
        Product not found for id: <b>{id}</b>
      </div>
    );
  }

  if (!productData) return <div className="opacity-0" />;

  const handleAddToCart = () => {
    if (productData.sizes?.length > 0 && !size) {
      alert("Please select a size");
      return;
    }
    addToCart(productData._id, size);
    // No alert on successful add to cart
  };

  return (
    <div className="border-t-0 pt-10">
      <div className="flex gap-9 sm:gap-11 flex-col sm:flex-row">
        {/* Thumbnails */}
        <div className="flex sm:flex-col overflow-x-auto sm:overflow-y-auto justify-between sm:justify-normal sm:w-[10%] w-full gap-6">
          {productData.image?.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`${productData.name} ${index + 1}`}
              className="w-full sm:w-auto sm:mb-1 flex-shrink-0 cursor-pointer rounded"
              onClick={() => setMainImage(img)}
              loading="lazy"
            />
          ))}
        </div>

        {/* Main Image */}
        <div className="flex-1">
          <img
            src={mainImage || productData.image?.[0] || ""}
            alt={productData.name}
            className="w-full h-auto rounded"
            loading="lazy"
          />
        </div>

        {/* Product Details */}
        <div className="flex-1 flex flex-col gap-4">
          <h1 className="text-2xl font-bold">{productData.name}</h1>
          <p className="text-xl text-black font-semibold">₹{productData.price}</p>

          {/* Star Rating */}
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <img
                key={i}
                src={
                  typeof productData.rating === "number" && i < Math.floor(productData.rating)
                    ? assets.star_icon
                    : assets.star_dull_icon
                }
                alt={i < Math.floor(productData.rating) ? "filled star" : "empty star"}
                className="w-5 h-5 inline-block"
              />
            ))}
            <span className="text-gray-600 ml-2">
              {typeof productData.rating === "number" ? productData.rating.toFixed(1) : "Rating"}
            </span>
            <p className="pl-2">(122)</p>
          </div>

          <p className="text-gray-700">{productData.description}</p>

          {/* Sizes */}
          {productData.sizes?.length > 0 && (
            <div className="flex flex-col gap-2 my-8">
              <p>Select Size :</p>
              <div className="flex gap-2">
                {productData.sizes.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setSize(item)}
                    className={`py-2 px-4 bg-gray-100 border rounded focus:outline-none ${
                      item === size ? "border-orange-500 ring-2 ring-orange-200" : "border-transparent"
                    }`}
                    aria-pressed={item === size}
                  >
                    {item}
                  </button>
                ))}
              </div>
              {!size && (
                <p className="text-gray-500 text-sm mt-2">
                  Choose a size so we can add the right item to your cart.
                </p>
              )}
            </div>
          )}

          {/* ADD TO CART Button */}
          <button
            onClick={handleAddToCart}
            className="bg-black active:scale-95  text-white px-4 py-3 text-sm active:bg-gray-700"
          >
            ADD TO CART
          </button>

          <hr className="mt-8 sm:w-4/4" />
          <div className="text-sm text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% Original Product</p>
            <p>Cash on delivery is available on this product.</p>
            <p>Easy return and exchange policy within 7 days</p>
          </div>
        </div>
      </div>

      <div className="mt-20">
        <div className="flex">
          <b className="border px-5 py-3 text-sm">Description</b>
          <p className="border px-5 py-3 text-sm">Reviews(122)</p>
        </div>
        <div className="flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500">
          <p>Step up your style with these lightweight men’s casual sneakers...</p>
          <p>Made with 100% premium cotton, this oversized t-shirt is designed for comfort...</p>
        </div>
      </div>

      <RelatedProducts category={productData.category} subCategory={productData.subCategory} />
    </div>
  );
};

export default Product;
