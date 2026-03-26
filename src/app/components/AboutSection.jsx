"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";



const AboutSection = () => {
  return (
    <section className="text-black" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-start py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h4 className="text-base mb-5 lg:text-md">OUR STORY</h4>
          <h2 className="text-4xl font-bold text-black mb-4 md:text-[30px]">
            Welcome to EatWell
          </h2>
          <p className="text-base mb-5 text-[#ADB7BE] lg:text-md">
            Founded with a passion for farm-to-table dining, EatWell brings you the freshest ingredients and finest culinary experiences right in your neighborhood. We believe in crafting dishes that not only taste extraordinary but also nourish the soul.
          </p>
          <p className="text-base mb-5 text-[#ADB7BE] lg:text-md">
            Whether you are joining us for a cozy family dinner or a quick lunch break, our welcoming atmosphere and diverse menu promise to deliver a memorable dining experience. 
          </p>
          <p className="text-sm text-orange-500 font-semibold mb-2">
            *Please note: This is a project website created for learning coding and web development. It is a mock/portfolio project and not a real restaurant.
          </p>
          <div>
            <Link
              href="/#contact"
              className="justify-center flex my-6 md:px-3 py-3 w-full sm:w-fit  md:mr-4 bg-orange-500 hover:bg-orange-600 transition-colorsfrom-cyan-900 to-slate-500
                hover:text-white text-white text-sm rounded"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
        <Image
          src="/images/about_img_1.jpg"
          width={600}
          alt="images"
          height={800}
          className=" md:h-[40vh]  lg:h-[40vh] object-cover xl:h-[56vh]"
        />
      </div>
    </section>
  );
};

export default AboutSection;
