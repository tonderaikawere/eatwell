"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "Classic Avocado Toast",
    description: "Smashed avocado on artisanal sourdough, topped with cherry tomatoes and poached eggs.",
    price: ["$12.50"],
    image: "/images/menu_1.jpg",
    tag: ["BREAKFAST"],
  },
  {
    id: 2,
    title: "Pancakes with Maple Syrup",
    description: "Fluffy buttermilk pancakes stacked high, served with fresh berries and pure maple syrup.",
    price: ["$14.00"],
    image: "/images/menu_2.jpg",
    tag: ["BREAKFAST"],
  },
  {
    id: 3,
    title: "Grilled Chicken Caesar",
    description: "Crisp romaine lettuce tossed in our homemade Caesar dressing with grilled chicken breast and garlic croutons.",
    price: ["$16.50"],
    image: "/images/menu_3.jpg",
    tag: ["LUNCH"],
  },
  {
    id: 4,
    title: "Truffle Mushroom Burger",
    description: "A juicy angus beef patty topped with Swiss cheese, sautéed mushrooms, and truffle aioli.",
    price: ["$18.50"],
    image: "/images/menu_1.jpg",
    tag: ["LUNCH"],
  },
  {
    id: 5,
    title: "Spicy Tuna Poke Bowl",
    description: "Fresh sashimi-grade tuna mixed with spicy mayo, edamame, avocado, and served over sushi rice.",
    price: ["$20.00"],
    image: "/images/menu_2.jpg",
    tag: ["LUNCH", "DINNER"],
  },
  {
    id: 6,
    title: "Lemon Herb Roasted Salmon",
    description: "Oven-roasted salmon fillet infused with lemon and herbs, served alongside seasonal roasted vegetables.",
    price: ["$28.50"],
    image: "/images/menu_3.jpg",
    tag: ["DINNER"],
  },
  {
    id: 7,
    title: "Classic Ribeye Steak",
    description: "A 12oz prime ribeye cooked to perfection, accompanied by garlic mashed potatoes and asparagus.",
    price: ["$45.00"],
    image: "/images/menu_1.jpg",
    tag: ["DINNER"],
  },
  {
    id: 8,
    title: "Penne Arrabbiata",
    description: "Al dente penne pasta served in a spicy tomato and garlic sauce, finished with fresh parsley.",
    price: ["$19.00"],
    image: "/images/menu_2.jpg",
    tag: ["DINNER"],
  },
  {
    id: 9,
    title: "Vegan Buddha Bowl",
    description: "A nourishing mix of quinoa, roasted sweet potatoes, kale, chickpeas, and a tahini dressing.",
    price: ["$17.50"],
    image: "/images/menu_3.jpg",
    tag: ["LUNCH", "DINNER"],
  },
  {
    id: 10,
    title: "Eggs Benedict",
    description: "Two poached eggs and Canadian bacon on English muffins, smothered in rich hollandaise sauce.",
    price: ["$15.50"],
    image: "/images/menu_1.jpg",
    tag: ["BREAKFAST"],
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("BREAKFAST");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 0, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="menu">
      <h2 className="text-center text-4xl  font-bold text-black mt-4 mb-8 md:mb-5">
        Delicious Menu
      </h2>
      <p className="text-center text-[#0000008e] max-w-2xl mx-auto">
        Browse our comprehensive menu featuring everything from hearty breakfasts to elegant dinners, all made with premium local ingredients.
      </p>
      <div className="text-white flex flex-col sm:flex-row justify-center items-center gap-4 md:gap-2 px-5 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="BREAKFAST"
          isSelected={tag === "BREAKFAST"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="LUNCH"
          isSelected={tag === "LUNCH"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="DINNER"
          isSelected={tag === "DINNER"}
        />
      </div>
      <ul
        ref={ref}
        className="grid md:grid-cols-2 md:px-14 xl:px-16 lg:p-0 gap-8 md:gap-16 lg:gap-8"
      >
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              price={project.price}
              imgUrl={project.image}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
