import React from "react";
import { useCart } from "../context/CartContext";
import image1 from "/cloth/1.jpg";
import image2 from "/cloth/2.jpg";
import image3 from "/cloth/3.jpg";
import image5 from "/cloth/5.jpg";
import image6 from "/cloth/6.jpg";

const Recommended = () => {
  const { addToCart } = useCart();
  
  // Array of clothing objects with image, price and description
  const clothItems = [
    {
      id: 1,
      image: image1,
      price: "$10.30",
      text: "T-shirt with multiple colors, for men",
    },
    {
      id: 2,
      image: image2,
      price: "$12.50",
      text: "T-shirt for men in blue color",
    },
    {
      id: 3,
      image: image3,
      price: "$15.99",
      text: "Brown winter coat medium size",
    },
    {
      id: 4,
      image: image3,
      price: "$8.30",
      text: "Brown winter coat medium size",
    },
    {
      id: 5,
      image: image5,
      price: "$22.10",
      text: "Backpack for everyday use",
    },
    {
      id: 6,
      image: image6,
      price: "$18.75",
      text: "Leather Wallet in blue color",
    },
    {
      id: 7,
      image: image6,
      price: "$9.99",
      text: "Canon camera black, 100x zoom",
    },
    {
      id: 1,
      image: image1,
      price: "$10.30",
      text: "Casual t-shirt for everyday wear",
    },
    {
      id: 2,
      image: image2,
      price: "$12.50",
      text: "Summer shorts comfortable fit",
    },
    { id: 3, image: image3, price: "$15.99", text: "Winter jacket waterproof" },
  ];

  const handleAddToCart = (item) => {
    const product = {
      id: item.id + 1000, // Offset to avoid conflicts
      name: item.text,
      price: parseFloat(item.price.replace('$', '')),
      image: item.image,
      category: "Clothing",
      brand: "Fashion Brand",
      rating: 4.2,
      features: ["Cotton", "Comfortable"],
      description: item.text,
      inStock: true,
    };
    addToCart(product);
  };

  return (
    <div className="mt-4 md:mt-6">
      <div className="w-full p-3 md:p-4 lg:container lg:mx-auto lg:px-0">
        <h1 className="text-black font-semibold text-lg md:text-xl lg:text-2xl">Recommended items</h1>
        <div className="mt-3 md:mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4">
          {clothItems.map((item, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-md bg-white hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col">
                <div className="flex justify-center items-center p-2 md:p-3 lg:p-4">
                  <img
                    src={item.image}
                    alt={`Cloth item ${index + 1}`}
                    className="h-24 md:h-28 lg:h-32 object-contain"
                  />
                </div>
                <div className="px-2 md:px-3 pb-2 md:pb-3">
                  <p className="text-black font-semibold text-sm md:text-base">{item.price}</p>
                  <p className="text-xs md:text-sm text-[color:var(--color-desc)] line-clamp-2">
                    {item.text}
                  </p>
                  <button 
                    onClick={() => handleAddToCart(item)}
                    className="mt-1.5 md:mt-2 w-full bg-blue-600 text-white py-1 md:py-1.5 px-2 rounded text-xs md:text-sm hover:bg-blue-700 transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Recommended;
