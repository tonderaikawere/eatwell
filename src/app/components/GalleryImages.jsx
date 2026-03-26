"use client";
import React from "react";
import { motion } from "framer-motion";

const GalleryImages = ({ imgUrl, title }) => {
  return (
    <div className="relative group overflow-hidden rounded-xl shadow-lg h-full w-full cursor-pointer">
      <motion.div
        className="absolute inset-0 w-full h-full"
        style={{
          background: `url(${imgUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center center",
        }}
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.4 }}
      />
      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
        <h3 className="text-white font-bold text-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
          {title}
        </h3>
      </div>
    </div>
  );
};

export default GalleryImages;
