"use client";
import React, { useState } from "react";
import GithubIcon from "../../../public/github-icon.svg";
import LinkedinIcon from "../../../public/linkedin-icon.svg";
// import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const EmailSection = () => {
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value,
    };
    const JSONdata = JSON.stringify(data);
    const endpoint = "/api/send";

    // Form the request for sending data to the server.
    const options = {
      // The method is POST because we are sending data.
      method: "POST",
      // Tell the server we're sending JSON.
      headers: {
        "Content-Type": "application/json",
      },
      // Body of the request is the JSON data we created above.
      body: JSONdata,
    };

    const response = await fetch(endpoint, options);
    const resData = await response.json();

    if (response.status === 200) {
      console.log("Message sent.");
      setEmailSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      className="my-9 mb-0 md:my-8 grid py-24 xl:px-16 pb-10 gap-1 relative"
    >
      <h2 className="text-center text-4xl  font-bold text-black mt-4 mb-8 md:mb-5">
        Get In Touch
      </h2>
      <p className="text-center text-[#0000008e] max-w-2xl mx-auto mb-8">
        We would love to hear from you. For reservations, inquiries, or feedback, please drop us a message below. Note: This website is a mockup.
      </p>
      <div className="grid md:grid-cols-2 lg:gap-10 my-1 mb-0 md:my-1 xl:mt-10 py-2 xl:gap-20 pb-10 gap-4 relative">
        <div>
          {emailSubmitted ? (
            <p className="text-green-500 text-sm mt-2 font-semibold">
              Email sent successfully! We will get back to you soon.
            </p>
          ) : (
            <form className="flex flex-col" onSubmit={handleSubmit}>
              <div className="mb-6">
                <input
                  name="name"
                  type="text"
                  id="name"
                  required
                  className="bg-[#E6E6E6] placeholder-[#6b6f74] text-black text-sm block w-full p-2.5 rounded-sm"
                  placeholder="Your Name"
                />
              </div>
              <div className="mb-6">
                <input
                  name="email"
                  type="email"
                  id="email"
                  required
                  className="bg-[#E6E6E6] placeholder-[#6b6f74] text-black text-sm block w-full p-2.5 rounded-sm"
                  placeholder="Your Email Address"
                />
              </div>
              <div className="mb-6">
                <textarea
                  name="message"
                  id="message"
                  required
                  rows="4"
                  className="bg-[#E6E6E6] placeholder-[#6b6f74] text-black text-sm block w-full p-2.5 rounded-sm"
                  placeholder="Leave a message..."
                />
              </div>
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 transition-colors text-white font-medium py-2.5 px-6 rounded w-fit"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
        <div className="mt-8 md:mt-0 xl:pl-8">
          <p className="text-orange-500 font-bold mb-4 text-sm">* Mock Project Warning: This is a learning website, not a real business.</p>
          <p className="pt-3 pb-2 font-semibold text-black">Address:</p>
          <p className="pb-2 text-[#6b6f74]">Bulawayo, Zimbabwe</p>
          
          <p className="pt-4 pb-2 font-semibold text-black">Phone:</p>
          <p className="text-[#6b6f74]">+263 78 252 8050</p>
          
          <p className="pt-4 pb-2 font-semibold text-black">Email:</p>
          <a href="mailto:tondekawere@gmail.com" className="text-orange-500 hover:underline">
            tondekawere@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
};

export default EmailSection;
