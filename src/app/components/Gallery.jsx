"use client";
import React, { useRef } from "react";
import GalleryImages from "./GalleryImages";
import { motion, useInView } from "framer-motion";

const imageData = [
  {
    id: 1,
    image: "/images/menu_1.jpg",
    title: "Signature Platter",
    span: "col-span-2 md:col-span-1 row-span-2",
  },
  {
    id: 2,
    image: "/images/menu_2.jpg",
    title: "Gourmet Salad",
    span: "col-span-1 row-span-1",
  },
  {
    id: 3,
    image: "/images/menu_3.jpg",
    title: "Pasta Specials",
    span: "col-span-1 row-span-1",
  },
  {
    id: 4,
    image: "/images/offer_1.jpg",
    title: "Steak Frites",
    span: "col-span-1 row-span-1",
  },
  {
    id: 5,
    image: "/images/offer_2.jpg.webp",
    title: "Spicy Wings",
    span: "col-span-2 md:col-span-1 row-span-2",
  },
  {
    id: 6,
    image: "/images/offer_3.jpg",
    title: "Seafood Mix",
    span: "col-span-1 row-span-1",
  },
  {
    id: 7, // Fixed duplicate id
    image: "/images/offer_1.jpg",
    title: "Steak Frites",
    span: "col-span-1 row-span-1",
  },
];

const Gallery = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  // Check if it's the last item
  const isLastItem = (index) => index === imageData.length - 1;

  return (
    <section id="gallery" className="mt-20 px-5 xl:px-0">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-center text-4xl font-bold text-black mt-4 mb-4">
          Our Culinary Gallery
        </h2>
        <p className="text-center text-[#0000008e] mb-12 max-w-2xl mx-auto">
          Explore the visual feast of our finest dishes, crafted with passion
          and fresh ingredients to delight your senses.
        </p>
      </motion.div>
      <div
        ref={ref}
        className="grid grid-cols-2 md:grid-cols-3 grid-flow-dense gap-4 md:gap-6 w-full lg:px-16"
      >
        {imageData.map((item, index) => (
          <motion.div
            key={item.id}
            className={`
              w-full h-full min-h-[250px]
              ${item.span || ""}
              ${isLastItem(index) ? "col-span-2 md:col-span-1" : ""}
            `}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={
              isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
            }
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <GalleryImages imgUrl={item.image} title={item.title} />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
