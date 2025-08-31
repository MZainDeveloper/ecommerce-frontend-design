import React from "react";
import watch from "/8.jpg";
import laptop from "/7.jpg";
import camera from "/6.jpg";
import jug from "/10.jpg";
import mobile from "/3.jpg";

const Deals = () => {
  const deals = [
    { id: 1, number: "04", text: "Days" },
    { id: 2, number: "13", text: "Hour" },
    { id: 3, number: "34", text: "min" },
    { id: 4, number: "56", text: "Sec" },
  ];

  const items = [
    { image: watch, name: "Smart watches", discount: "-25%" },
    { image: laptop, name: "Laptops", discount: "-15%" },
    { image: camera, name: "GoPro cameras", discount: "-10%" },
    { image: jug, name: "Kettle", discount: "-5%" },
    { image: mobile, name: "Mobile phones", discount: "-20%" },
  ];

  return (
    <div className="mt-4 md:mt-6 lg:mt-8">
      <div className="bg-white p-3 md:p-4 w-full lg:container lg:mx-auto lg:rounded-md lg:border lg:border-gray-200 lg:px-4 xl:px-6 lg:py-4">
        {/* Mobile Layout */}
        <div className="lg:hidden">
          {" "}
          <div className="flex justify-between items-center">
            <div className="flex flex-col mb-4">
              <h2 className="text-black text-sm md:text-base font-semibold">
                Deals and offers
              </h2>
              <p className="text-xs md:text-sm text-equipment font-light">
                Electronic equipments
              </p>
            </div>

            <div className="flex items-center gap-0.5 md:gap-1 mb-4">
              {deals.map(
                (deal, index) =>
                  index !== 0 && (
                    <div
                      key={deal.id}
                      className="flex flex-col items-center bg-newsletter px-1.5 md:px-2 py-0.5 md:py-1 rounded"
                    >
                      <p className="font-bold text-desc text-xs md:text-sm">
                        {deal.number}
                      </p>
                      <p className="text-xs md:text-sm text-desc">{deal.text}</p>
                    </div>
                  )
              )}
            </div>
          </div>
          <div className="flex overflow-x-auto pb-3 md:pb-4 gap-2 md:gap-3 scrollbar-thin">
            {items.map((item, index) => (
              <div
                key={index}
                className="flex-shrink-0 border border-border flex flex-col justify-center items-center gap-1 md:gap-2 px-2 md:px-3 py-2 w-[120px] md:w-[140px] rounded-md"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 object-contain mb-1"
                />
                <p className="font-light text-center leading-3 md:leading-4 text-xs md:text-sm">
                  {item.name}
                </p>
                <p className="text-xs md:text-sm text-red bg-red-border rounded-full px-1.5 md:px-2 py-0.5 md:py-1 font-semibold">
                  {item.discount}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-6 gap-0">
            {/* Left Column: Deals and Offers */}
            <div className="flex flex-col justify-center col-span-1 px-2 xl:px-4">
              <h2 className="text-black text-sm lg:text-base xl:text-lg font-bold">
                Deals and offers
              </h2>
              <p className="text-xs lg:text-sm text-icons">
                Electronic equipments
              </p>
              <div className="mt-2 lg:mt-4 flex items-center gap-1 lg:gap-2">
                {deals.map((deal) => (
                  <div
                    key={deal.id}
                    className="flex flex-col items-center bg-gray rounded-md text-white px-1.5 lg:px-2 xl:px-3 py-1 lg:py-1.5 xl:py-2"
                  >
                    <p className="font-bold text-xs lg:text-sm">
                      {deal.number}
                    </p>
                    <p className="text-xs lg:text-sm">{deal.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Columns: Product Grid */}
            <div className="col-span-5 ml-2 lg:ml-4 xl:ml-8 2xl:ml-20 grid grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 lg:gap-4">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="h-full border-l border-border flex flex-col justify-center items-center gap-1 lg:gap-2 px-1 lg:px-2 py-2 lg:py-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-16 lg:w-16 lg:h-20 xl:w-20 xl:h-24 2xl:w-24 2xl:h-32 object-contain mb-1"
                  />
                  <p className="font-light text-xs lg:text-sm xl:text-base text-center leading-3 lg:leading-4">
                    {item.name}
                  </p>
                  <p className="text-xs lg:text-sm text-red bg-red-border rounded-full px-1.5 lg:px-2 xl:px-3 py-0.5 lg:py-1 xl:py-2 font-semibold">
                    {item.discount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Deals;
