import React from "react";
// Flag images
import australia from "/flags/australia.png";
import china from "/flags/china.png";
import france from "/flags/france.png";
import germany from "/flags/germany.png";
import dubai from "/flags/dubai.png";
import italy from "/flags/itlay.png";
import russia from "/flags/russia.png";
import scotland from "/flags/scotland.png";
import usa from "/flags/usa.png";
import england from "/flags/england.png";

const Suppliers = () => {
  const flags = [
    {
      image: dubai,
      name: "Arabic Emirates",
      text: "shopname.ae",
    },
    {
      image: australia,
      name: "Australia",
      text: "shopname.com.au",
    },
    {
      image: china,
      name: "China",
      text: "shopname.com.cn",
    },
    {
      image: france,
      name: "France",
      text: "shopname.com.fr",
    },
    {
      image: germany,
      name: "Germany",
      text: "shopname.com.gr",
    },
    {
      image: italy,
      name: "Itlay",
      text: "shopname.com.it",
    },
    {
      image: russia,
      name: "Russia",
      text: "shopname.com.ru",
    },
    {
      image: scotland,
      name: "Scotland",
      text: "shopname.com.sc",
    },
    {
      image: usa,
      name: "USA",
      text: "shopname.com.us",
    },
    {
      image: england,
      name: "England",
      text: "shopname.co.uk",
    },
  ];
  return (
    <div className="mt-4 md:mt-6">
      <div className="w-full p-3 md:p-4 lg:container lg:mx-auto lg:px-0">
        <h1 className="text-black font-semibold text-lg md:text-xl lg:text-2xl">
          Suppliers by region
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-4 mt-4 md:mt-6">
          {flags.map((flag, index) => (
            <div key={index} className="text-black hover:bg-gray-50 p-2 rounded-lg transition-colors cursor-pointer">
              <div className="flex items-center gap-2 md:gap-3">
                <img
                  src={flag.image}
                  alt={flag.name}
                  className="w-8 h-8 md:w-10 md:h-10 object-contain flex-shrink-0"
                />
                <div className="flex flex-col min-w-0">
                  <p className="font-light text-sm md:text-base">{flag.name}</p>
                  <p className="text-xs md:text-sm text-desc truncate">{flag.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Suppliers;
