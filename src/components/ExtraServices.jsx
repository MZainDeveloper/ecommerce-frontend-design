import React from "react";
// Images
import industry from "/image108.png";
import rainbow from "/image104.png";
import aeroplane from "/image106.png";
import man from "/image107.png";
// Icons
import { IoMdSearch } from "react-icons/io";
import { RiHome3Line } from "react-icons/ri";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { MdOutlineSecurity } from "react-icons/md";
const ExtraServices = () => {
  const services = [
    {
      image: industry,
      text: "Source from\nIndustry Hubs",
      icon: <IoMdSearch size={32} className=" " />,
    },
    {
      image: rainbow,
      text: "Customize Your\nProducts",
      icon: <RiHome3Line size={32} className=" " />,
    },
    {
      image: aeroplane,
      text: "Fast, reliable shipping\nby ocean or air",
      icon: <BsFillArrowRightCircleFill size={32} className=" " />,
    },
    {
      image: man,
      text: "Product monitoring\nand inspection",
      icon: <MdOutlineSecurity size={32} className=" " />,
    },
  ];
  return (
    <div className="mt-4 md:mt-6">
      <div className="w-full lg:container lg:mx-auto">
        <h1 className="text-black font-semibold text-lg md:text-xl lg:text-2xl px-3 md:px-4 lg:px-0">
          Our extra services
        </h1>

        {/* Mobile layout - horizontal scrolling */}
        <div className="mt-3 md:mt-4 flex overflow-x-auto pb-4 md:pb-6 gap-3 md:gap-4 lg:hidden scrollbar-thin p-3 md:p-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[240px] md:w-[280px] border border-gray-200/60 bg-white rounded-md relative shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative">
                <img
                  src={service.image}
                  alt="service"
                  className="w-full h-28 md:h-36 rounded-t-md object-cover brightness-75 contrast-125"
                />
                <div className="absolute bg-service-bg right-3 md:right-4 -bottom-5 md:-bottom-6 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-md">
                  {service.icon}
                </div>
              </div>
              <p className="text-black font-medium text-xs md:text-sm px-3 md:px-4 pt-6 md:pt-8 pb-3 md:pb-4 whitespace-pre-line">
                {service.text}
              </p>
            </div>
          ))}
        </div>

        {/* Desktop layout - grid */}
        <div className="mt-4 hidden lg:grid lg:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-md relative border border-gray-200/60 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              <img
                src={service.image}
                alt="service"
                className="w-full h-28 lg:h-32 xl:h-36 rounded-t-md object-cover brightness-75 contrast-150"
              />
              <div className="absolute bg-service-bg right-4 lg:right-6 bottom-12 lg:bottom-14 xl:bottom-16 rounded-full w-12 h-12 lg:w-14 lg:h-14 xl:w-16 xl:h-16 flex items-center justify-center shadow-md">
                {service.icon}
              </div>
              <p className="text-black font-medium line-height-1 px-4 lg:px-6 py-4 lg:py-6 whitespace-pre-line text-sm lg:text-base">
                {service.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExtraServices;
