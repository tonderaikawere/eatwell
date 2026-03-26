import Image from "next/image";
import React from "react";
import img1 from "../../../public/images/menu_1.jpg";
import img2 from "../../../public/images/menu_2.jpg";
import img3 from "../../../public/images/menu_3.jpg";

const FramerImage = Image;

const FirstCards = ({ img, title, price, summary,  but }) => {
  return (
    <li className="w-full h-full pb-5 flex flex-col shadow-sm rounded-md overflow-hidden bg-white">
      <a className="w-full cursor-pointer">
        <FramerImage
          src={img}
          alt={title}
          className="w-full h-auto object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
          priority
          sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 50vw"
        />
      </a>
      <div className="text text-center py-5 lg:py-4 xl:pb-4 px-5 flex flex-col flex-grow">
        {price && <span className="text-orange-600 font-bold mb-2">{price}</span>}
        <a href="/#news" className="">
          <h5 className="text-xl font-bold mb-2">{title}</h5>
        </a>
        <p className="text-[#0000008e] mb-4 xl:text-[15px] flex-grow">{summary}</p>

        <a
          href="/#contact"
          className="mt-auto justify-center flex md:px-3 p-3 xl:py-2 w-fit mx-auto bg-orange-600 rounded text-white hover:bg-orange-700 transition-colors text-sm"
        >
          {but}
        </a>
      </div>
    </li>
  );
};

const News = () => {
  return (
    <section className="bg-[#F8F9FA] xl:mt-20 py-3 px-2 md:pt-10">
      <h2 className="text-center text-4xl  font-bold text-black mt-4 mb-8 md:mb-5">
        News
      </h2>
      <p className="text-center text-[#0000008e] max-w-2xl mx-auto">
        Stay up-to-date with our latest events, seasonal ingredients, and culinary awards in the community.
      </p>
      <div className="px-5 grid grid-cols-1 sm:grid-cols-3 gap-6 list-none py-5 xl:px-32">
        <FirstCards
          img={img1}
          title="New Seasonal Menu Tasting"
          summary="Join us this weekend as our executive chef unveils a brand-new tasting menu featuring straight-from-the-farm ingredients."
          but="Read More"
        />
        <FirstCards
          img={img2}
          title="Voted Best Local Restaurant"
          summary="We are thrilled and humbled to announce that EatWell has been voted 'Best Local Restaurant 2024' by our wonderful community."
          but="Read More"
        />
        <FirstCards
          img={img3}
          title="Host Your Private Event"
          summary="Looking for a venue? Our newly renovated private dining area is perfect for corporate events, birthdays, and celebrations."
          but="Read More"
        />
      </div>
    </section>
  );
};

export default News;
