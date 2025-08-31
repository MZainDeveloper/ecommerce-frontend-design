import React from "react";
// Images
import plant from "/image92.png";
import softchair from "/interior/1.jpg";
import lamp from "/interior/6.jpg";
import mattress from "/interior/5.png";
import wood from "/interior/3.jpg";
import mixer from "/interior/9.jpg";
import blender from "/interior/8.jpg";
import appliance from "/interior/7.png";
import decoration from "/interior/4.jpg";
// Icons
import { GoArrowRight } from "react-icons/go";
const Outdoor = () => {
  const items = [
    { image: softchair, name: "Soft chairs", text: "From USD 19" },
    { image: lamp, name: "Lamps", text: "From USD 19" },
    { image: mattress, name: "Mattresses", text: "From USD 19" },
    { image: wood, name: "Wooden Jugs", text: "From USD 19" },
    { image: mixer, name: "Kitchen mixers", text: "From USD 100" },
    { image: blender, name: "Blenders", text: "From USD 39" },
    { image: appliance, name: "Home appliances", text: "From USD 19" },
    { image: decoration, name: "Decoration Pieces", text: "From USD 10" },
  ];

  return (
    <div className="mt-2 md:mt-4">
      <div className="bg-white w-full lg:container lg:mx-auto lg:rounded-md lg:border lg:border-gray-200">
        {/* Mobile Layout */}
        <div className="lg:hidden">
          {" "}
          <h2 className="text-black text-sm md:text-base font-semibold p-3 md:p-4 border-b border-gray-200/60">
            Home and outdoor
          </h2>{" "}
          <div className="flex overflow-x-auto pb-2 md:pb-3 scrollbar-thin">
            <div className="flex border-r border-l border-b border-gray-200/60">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 border-r border-gray-200/60 last:border-r-0 w-[120px] md:w-[140px] flex flex-col items-center p-2 md:p-3"
                >
                  <div className="flex justify-center ">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 md:w-20 md:h-20 object-contain"
                    />
                  </div>
                  <p className="text-center font-medium text-xs md:text-sm">{item.name}</p>
                  <p className="text-center text-xs md:text-sm text-gray-500">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>{" "}
          <div className="flex items-center p-3 md:p-4 gap-2 border-b border-gray-200">
            <a href="#" className="text-blue-500 flex items-center text-sm md:text-base">
              Source now
            </a>
            <GoArrowRight size={16} className="md:w-5 md:h-5 font-bold text-blue" />
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-[200px_1fr] lg:grid-cols-[250px_1fr] xl:grid-cols-[300px_1fr] 2xl:grid-cols-[350px_1fr]">
            {/* Left Column: Home and Outdoor - now with fixed width */}
            <div className="relative h-full min-h-[200px] lg:min-h-[250px] xl:min-h-[300px] bg-box-1">
              <img
                src={plant}
                alt="Plant"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 lg:top-4 lg:left-4 xl:top-6 xl:left-6 z-10">
                <h2 className="text-black text-sm lg:text-base xl:text-lg 2xl:text-xl font-semibold">
                  Home and <br /> outdoor
                </h2>
                <button className="bg-white mt-2 lg:mt-3 xl:mt-4 px-2 lg:px-3 xl:px-4 py-1 lg:py-1.5 xl:py-2 rounded-md text-xs lg:text-sm hover:bg-gray-50 transition-colors">
                  Source now
                </button>
              </div>
            </div>

            {/* Right Columns: Product Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item, index) => {
                // Calculate row and column position
                const colsPerRow =
                  window.innerWidth >= 1280
                    ? 4
                    : window.innerWidth >= 1024
                    ? 3
                    : 2;
                const row = Math.floor(index / colsPerRow);
                const col = index % colsPerRow;

                return (
                  <div
                    key={index}
                    className={`h-full flex flex-col justify-between px-2 lg:px-3 xl:px-4 py-2 lg:py-3 xl:py-4
                      ${col > 0 ? "border-l border-gray-200" : ""}
                      ${row > 0 ? "border-t border-gray-200" : ""}`}
                  >
                    <div>
                      <p className="font-medium text-xs lg:text-sm xl:text-base">
                        {item.name}
                      </p>
                      <p className="text-xs lg:text-sm text-icons">
                        {item.text}
                      </p>
                    </div>

                    <div className="flex justify-end mt-1 lg:mt-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-10 h-10 lg:w-12 lg:h-12 xl:w-16 xl:h-16 2xl:w-20 2xl:h-20 object-contain"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Outdoor;
