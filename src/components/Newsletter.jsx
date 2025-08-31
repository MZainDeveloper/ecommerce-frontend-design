import React from "react";
import { FaRegEnvelope } from "react-icons/fa";
const Newsletter = () => {
  return (
    <div className="bg-newsletter mt-6 md:mt-8">
      <div className="py-6 md:py-8 lg:py-10 container flex flex-col text-center px-3 md:px-4 lg:px-0">
        <h1 className="text-black font-semibold text-base md:text-lg lg:text-xl">
          Subscribe on our newsletter
        </h1>
        <p className="text-newsletter-text font-light text-xs md:text-sm lg:text-base mt-1 md:mt-2">
          Get daily news on upcoming offers from many supplies all over the
          world
        </p>
        <div className="flex flex-col md:flex-row items-center mx-auto mt-3 md:mt-4 gap-2 md:gap-3 w-full max-w-sm md:max-w-lg">
          <div className="flex items-center w-full bg-white rounded-md py-2 md:py-2.5 px-2 md:px-3 shadow-sm">
            <FaRegEnvelope size={16} className="md:w-5 md:h-5 text-desc mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Email"
              className="bg-transparent outline-none text-sm md:text-base lg:text-lg text-desc w-full"
            />
          </div>
          <button className="w-full md:w-auto bg-blue text-white rounded-md px-3 md:px-4 py-2 md:py-2.5 hover:bg-blue/90 transition-colors duration-200 text-sm md:text-base">
            Subscribe
          </button>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;
