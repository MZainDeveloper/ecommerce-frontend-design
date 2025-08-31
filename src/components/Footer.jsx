import React from "react";
// Images
import logo from "/logo-colored.svg";
import apple from "/apple2.png";
import google from "/google2.png";
// Icons
import { FaFacebook } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import FooterBottom from "./FooterBottom";
const Footer = () => {
  const footer = [
    {
      title:
        "Follow us on social media for the latest updates and exclusive deals. Shop smart, shop Brandify.",
      links: (
        <div className="flex gap-4">
          <FaFacebook
            size={24}
            className="text-icons-2 hover:opacity-80 cursor-pointer"
          />
          <FaLinkedin
            size={24}
            className="text-icons-2 hover:opacity-80 cursor-pointer"
          />
          <FaYoutube
            size={24}
            className="text-icons-2 hover:opacity-80 cursor-pointer"
          />
          <AiFillInstagram
            size={24}
            className="text-icons-2 hover:opacity-80 cursor-pointer"
          />
        </div>
      ),
    },
    {
      title: "About",
      links: ["About Us", "Find store", "Categories", "Blogs"],
    },
    {
      title: "Partnership",
      links: ["Contact Us", "Returns", "Shipping Info", "FAQs"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    },
    {
      title: "For users",
      links: ["Login", "Register", "Settings", "My Orders"],
    },
    {
      title: "Get app",
      links: (
        <div className="flex md:flex-col gap-2">
          <img src={apple} alt="Apple Store" className="w-32 md:w-36" />
          <img src={google} alt="Google Play" className="w-32 md:w-36" />
        </div>
      ),
    },
  ];
  return (
    <>
      <div className="bg-white">
        <div className="w-full py-4 md:py-6 lg:py-8 xl:py-10 p-3 md:p-4 px-3 md:px-4 lg:px-16 xl:px-24">
          {/* Mobile Footer */}
          <div className="lg:hidden">
            <div className="flex flex-col gap-4 md:gap-6">
              <div className="flex flex-col gap-3 md:gap-4">
                <img src={logo} alt="Logo" className="w-24 md:w-28 mb-1" />
                <p className="text-desc text-xs md:text-sm">{footer[0].title}</p>
                <div className="flex gap-4 md:gap-5">
                  <FaFacebook
                    size={18}
                    className="md:w-5 md:h-5 text-icons-2 hover:opacity-80 cursor-pointer transition-opacity"
                  />
                  <FaLinkedin
                    size={18}
                    className="md:w-5 md:h-5 text-icons-2 hover:opacity-80 cursor-pointer transition-opacity"
                  />
                  <FaYoutube
                    size={18}
                    className="md:w-5 md:h-5 text-icons-2 hover:opacity-80 cursor-pointer transition-opacity"
                  />
                  <AiFillInstagram
                    size={18}
                    className="md:w-5 md:h-5 text-icons-2 hover:opacity-80 cursor-pointer transition-opacity"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 md:gap-4">
                {footer.slice(1, 5).map((item, index) => (
                  <div key={index} className="flex flex-col gap-1 md:gap-1.5">
                    <p className="font-medium text-black text-xs md:text-sm">
                      {item.title}
                    </p>
                    {Array.isArray(item.links) && (
                      <div className="flex flex-col gap-0.5 md:gap-1">
                        {item.links.map((link, i) => (
                          <p
                            key={i}
                            className="text-desc text-xs md:text-sm leading-relaxed hover:text-gray-600 cursor-pointer transition-colors"
                          >
                            {link}
                          </p>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-2">
                <p className="font-medium text-black text-xs md:text-sm mb-2">
                  {footer[5].title}
                </p>
                <div className="flex gap-2 md:gap-3">
                  <img src={apple} alt="Apple Store" className="w-24 h-8 md:w-28 md:h-10 hover:opacity-80 cursor-pointer transition-opacity" />
                  <img src={google} alt="Google Play" className="w-24 h-8 md:w-28 md:h-10 hover:opacity-80 cursor-pointer transition-opacity" />
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Footer */}
          <div className="hidden lg:block">
            <div className="grid grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 lg:gap-6 xl:gap-8 2xl:gap-12">
              {footer.map((item, index) => (
                <div key={index} className="flex flex-col gap-2 lg:gap-3">
                  {index === 0 && (
                    <img
                      src={logo}
                      alt="Logo"
                      className="mb-1 lg:mb-2 w-20 lg:w-24 xl:w-28 2xl:w-32"
                    />
                  )}
                  <p
                    className={`font-light text-xs lg:text-sm xl:text-base ${
                      index === 0 ? "text-desc" : "text-black font-medium"
                    }`}
                  >
                    {item.title}
                  </p>
                  {Array.isArray(item.links) ? (
                    <div className="flex flex-col gap-1 lg:gap-2">
                      {item.links.map((link, i) => (
                        <p
                          key={i}
                          className="text-desc font-light hover:text-gray-600 cursor-pointer transition-colors text-xs lg:text-sm"
                        >
                          {link}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div className="text-desc font-light text-xs lg:text-sm">
                      {item.links}
                    </div>
                  )}
                </div>
              ))}{" "}
            </div>
          </div>
        </div>
        <FooterBottom />
      </div>
    </>
  );
};

export default Footer;
