import React from "react";
import Facebook from "../../../public/svgs/facebook.svg";
import Twit from "../../../public/svgs/twitter.svg";
import Insta from "../../../public/svgs/instagram.svg";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="footer bg-[#222] xl:justify-center text-white">
      <div className="container py-12 px-5 xl:px-20 xl:py-20 lg:px-9 xl:m-auto">
        <div className="grid gap-8 md:grid-cols-3 pb-5">
          <div>
            <h6 className="text-white pb-3 font-bold">ABOUT MOCK PROJECT</h6>
            <p className="text-gray-400 pb-4 pr-4">
              EatWell is a fictional restaurant created as a mock web development project by Tonderai Kawere. It demonstrates modern Next.js features, Tailwind styling, and responsive design.
            </p>
          </div>
          <div>
            <h6 className="text-white pb-3 font-bold">QUICK LINKS</h6>
            <ul className="grid gap-2">
              <li><a href="/#home" className="text-gray-400 hover:text-white transition-colors">Home</a></li>
              <li><a href="/#about" className="text-gray-400 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/#menu" className="text-gray-400 hover:text-white transition-colors">Menu</a></li>
              <li><a href="/#gallery" className="text-gray-400 hover:text-white transition-colors">Gallery</a></li>
              <li><a href="/#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h6 className="text-white pb-3 font-bold">CONNECT WITH ME</h6>
            <div className="socials flex flex-row gap-4 mt-2">
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="w-8 h-8 p-1.5 bg-gray-400 hover:bg-white transition-colors rounded-full flex items-center justify-center">
                <Image src={Twit} alt="Twitter Icon" />
              </a>
              <a href="https://github.com/" target="_blank" rel="noreferrer" className="w-8 h-8 p-1.5 bg-gray-400 hover:bg-white transition-colors rounded-full flex items-center justify-center">
                <Image src={Facebook} alt="Facebook Icon" />
              </a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="w-8 h-8 p-1.5 bg-gray-400 hover:bg-white transition-colors rounded-full flex items-center justify-center">
                <Image src={Insta} alt="Instagram Icon" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8">
          <p className="text-gray-400 text-center text-sm">
            © {new Date().getFullYear()} Tonderai Kawere. All rights reserved. Built as a mock project based on modern templates.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
