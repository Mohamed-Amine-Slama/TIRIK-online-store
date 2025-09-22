import React from "react";
import { motion } from "framer-motion";
import Heading from "../Products/Heading";
import Product from "../Products/Product";

const BestSellers = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="w-full pb-20">
      <Heading heading="Our Bestsellers" />
      <motion.div 
        className="w-full grid grid-cols-1 md:grid-cols-2 lgl:grid-cols-3 xl:grid-cols-4 gap-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants}>
          <Product
            _id="1011"
            img="image here"
            productName="Flower Base"
            price="35.00"
            color="Blank and White"
            badge={true}
            des="Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic excepturi quibusdam odio deleniti reprehenderit facilis."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Product
            _id="1012"
            img="image here"
            productName="New Backpack"
            price="180.00"
            color="Gray"
            badge={false}
            des="Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic excepturi quibusdam odio deleniti reprehenderit facilis."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Product
            _id="1013"
            img="image here"
            productName="Household materials"
            price="25.00"
            color="Mixed"
            badge={true}
            des="Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic excepturi quibusdam odio deleniti reprehenderit facilis."
          />
        </motion.div>
        <motion.div variants={itemVariants}>
          <Product
            _id="1014"
            img="image here"
            productName="Travel Bag"
            price="220.00"
            color="Black"
            badge={false}
            des="Lorem ipsum dolor sit amet consectetur adipisicing elit. Hic excepturi quibusdam odio deleniti reprehenderit facilis."
          />
        </motion.div>
      </motion.div>
    </div>
  );
};

export default BestSellers;
