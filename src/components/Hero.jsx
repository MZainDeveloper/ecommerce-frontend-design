import { React, useState } from "react";
import HeroBox1 from "./HeroBox1";
import HeroBox2 from "./HeroBox2";
import HeroBox3 from "./HeroBox3";
const Hero = () => {
  const categories = [
    {
      name: "Automobiles",
    },
    {
      name: "Clothes and wear",
    },
    {
      name: "Home interiors",
    },
    {
      name: "Compuer and tech",
    },
    {
      name: "Tools, equipments",
    },
    {
      name: "Sports and outdoor",
    },
    {
      name: "Food items",
    },
    {
      name: "Machinery tools",
    },
    {
      name: "More category",
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="mt-2 md:mt-4">
      <div className="w-full lg:container lg:mx-auto lg:bg-white lg:rounded-md lg:border lg:border-border lg:px-4 xl:px-6 lg:py-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-2 md:gap-4 lg:min-h-[400px] xl:min-h-[450px]">
          {/* Left Side - Col 1 */}
          <div className="hidden lg:flex lg:flex-col lg:gap-1 xl:gap-1.5">
            {categories.map((category, i) => (
              <div
                key={i}
                className={`py-2 px-2 rounded-md cursor-pointer transition-colors ${
                  i === activeIndex
                    ? "bg-hover text-black font-bold"
                    : "text-hero-text"
                }`}
                onClick={() => setActiveIndex(i)}
                onMouseEnter={() => setActiveIndex(i)}
              >
                <p className="text-hero-text text-sm xl:text-base">{category.name}</p>
              </div>
            ))}
          </div>
          {/* Mid Side - Col 2-4 */}
          <div className="col-span-1 lg:col-span-3 relative flex items-center justify-center min-h-[250px] md:min-h-[300px] lg:min-h-[400px]">
            {/* Text overlay */}
            <div className="absolute top-4 left-4 md:top-8 md:left-8 lg:top-12 lg:left-16 xl:top-15 xl:left-28 z-10">
              <p className="text-lg md:text-xl lg:text-2xl font-light text-black tracking-wide">
                Latest trending
              </p>
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-2 md:mb-4">
                Electronic items
              </h2>
              <button className="bg-white px-3 md:px-4 py-1.5 md:py-2 lg:py-3 rounded-md text-xs md:text-sm text-blue hover:bg-gray-50 transition-colors">
                Learn more
              </button>
            </div>
            <img
              src="/main11.png"
              alt="Laptop and Mobile"
              className="h-full w-full object-cover rounded-md lg:rounded-none"
            />
          </div>
          {/* Right Side - Col 3 */}
          <div className="hidden lg:flex lg:flex-col lg:justify-between lg:gap-2 xl:gap-4">
            {/* Box 1 */}
            <HeroBox1 />
            {/* Box 2 */}
            <HeroBox2 />
            {/* Box 3 */}
            <HeroBox3 />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
