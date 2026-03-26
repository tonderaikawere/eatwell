import Image from 'next/image';
import React from 'react'
import img1 from "../../../public/images/offer_1.jpg"
import img2 from "../../../public/images/offer_2.jpg.webp"
import img3 from "../../../public/images/offer_3.jpg"

const FramerImage = (Image);


const FirstCards = ({ img, title, price, summary, link, but }) => {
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
        <span className="text-orange-600 font-bold mb-2">{price}</span>
        <a href="/#menu" className="">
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


const Offer = () => {
  return (
    <section id='offer' className="bg-[#F8F9FA] py-3 px-2 md:pt-10">
      <h5 className="text-center">OUR OFFERS</h5>
      <h2 className="text-center text-4xl  font-bold text-black mt-4 mb-8 md:mb-5">
        Our Offer This Summer
      </h2>
      <p className="text-center text-[#0000008e] max-w-2xl mx-auto">
        Discover limited-time specials curated by our executive chef to bring the best flavors of the season straight to your table.
      </p>
      <div className="px-5 grid grid-cols-1 sm:grid-cols-3 gap-6 list-none py-5 xl:px-32">
        <FirstCards
          img={img1}
          price="$24.50"
          title="Summer BBQ Ribs"
          summary="Tender, slow-cooked ribs glazed with our signature homemade BBQ sauce, served with crispy fries and fresh coleslaw."
          but="Order Now"
        />
        <FirstCards
          img={img2}
          price="$18.00"
          title="Spicy Chicken Wings"
          summary="A dozen perfectly fried wings tossed in a spicy buffalo sauce, complete with a side of creamy blue cheese dip."
          but="Order Now"
        />
        <FirstCards
          img={img3}
          price="$28.50"
          title="Premium Seafood Mix"
          summary="A delightful combination of grilled prawns, calamari, and mussels, served over a bed of saffron-infused rice."
          but="Order Now"
        />
      </div>
    </section>
  );
}

export default Offer