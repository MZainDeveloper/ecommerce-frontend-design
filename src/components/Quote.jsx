import React from "react";

const Quote = () => {
  return (
    <div className="mt-2 md:mt-4">
      <div className="bg-white w-full lg:container lg:mx-auto lg:rounded-md">
        <div className="flex flex-col lg:flex-row justify-between bg lg:rounded-md overflow-hidden">
          <div className="w-full lg:w-1/2 flex flex-col p-3 md:p-4 lg:px-4 lg:py-6 xl:py-10 gap-2 md:gap-3 text-white">
            <h1 className="font-semibold text-lg md:text-xl lg:text-2xl xl:text-3xl tracking-wide">
              An easy way to send <br /> requests to all suppliers
            </h1>
            <p className="hidden lg:block font-light tracking-wider text-sm xl:text-base">
              Easily connect with all your suppliers in just a few clicks. Save
              time <br /> by sending requests in bulk.
            </p>
            <button className="lg:hidden bg-blue text-white font-medium rounded-md px-3 md:px-4 py-1.5 md:py-2 w-fit mt-2 md:mt-3 text-sm md:text-base">
              Send inquiry
            </button>
          </div>
          {/* Form */}
          <div className="hidden lg:block bg-white text-black rounded-lg shadow-md p-4 lg:p-6 xl:p-8 mx-3 lg:mx-4 xl:mx-6 my-3 lg:my-4 xl:my-6 w-full lg:w-1/3">
            <h3 className="text-base lg:text-lg font-semibold mb-3 lg:mb-4">
              Send quote to suppliers
            </h3>
            <form className="flex flex-col gap-3 lg:gap-4">
              <input
                type="text"
                placeholder="What item you need?"
                className="w-full border border-gray-200 rounded-md px-2 lg:px-3 py-2 lg:py-3 text-sm lg:text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-500 font-light placeholder-black"
              />{" "}
              <textarea
                placeholder="Type more details"
                className="w-full border border-gray-200 rounded-md px-2 lg:px-3 py-2 lg:py-3 text-sm lg:text-base h-20 lg:h-24 text-black focus:outline-none focus:ring-2 focus:ring-blue-500 font-light placeholder-gray-400 resize-none"
              ></textarea>{" "}
              <div className="flex gap-2 flex-wrap">
                <input
                  type="text"
                  placeholder="Quantity"
                  className="flex-grow min-w-0 border border-gray-200 rounded-md px-2 lg:px-3 py-2 text-sm lg:text-base text-black focus:outline-none focus:ring-2 focus:ring-blue-500 font-light placeholder-black"
                />
                <select className="border border-gray-200 rounded-md px-2 lg:px-3 py-2 text-sm lg:text-base bg-white flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Pcs</option>
                  <option>Kg</option>
                  <option>Tons</option>
                </select>
              </div>
              <button className="bg-blue-600 text-white py-2 lg:py-3 px-4 lg:px-6 rounded-md text-sm lg:text-base font-medium hover:bg-blue-700 transition-colors w-auto self-start">
                Send inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quote;
