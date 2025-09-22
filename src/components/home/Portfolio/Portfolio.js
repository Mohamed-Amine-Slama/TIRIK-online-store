import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { paginationItems } from "../../../constants";

const Portfolio = () => {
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

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="w-full pb-20">
      <motion.div 
        className="text-center mb-16"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-3xl md:text-4xl font-bold font-titleFont text-primeColor mb-4">
          Our Product Portfolio
        </h2>
        <p className="text-lg text-lightText font-bodyFont max-w-2xl mx-auto">
          Explore our comprehensive catalog of professional display solutions, 
          material samples, and innovative eco-friendly products.
        </p>
      </motion.div>
      
      <motion.div 
        className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {paginationItems.map((product, index) => (
          <motion.div
            key={product._id}
            variants={cardVariants}
            whileHover={{ 
              y: -10,
              transition: { duration: 0.3, ease: "easeOut" }
            }}
          >
            <Link 
              to={`/product/${product.productName.toLowerCase().split(" ").join("")}`}
              state={{ item: product }}
              className="group relative block overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <motion.div 
                className="relative w-full h-80 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 text-lg overflow-hidden"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <div className="text-center z-10">
                  {product.img}
                </div>
                
                {/* Hover Overlay with Product Info */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-80 transition-all duration-300 flex items-center justify-center">
                  <div className="text-white text-center p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="text-2xl font-bold font-titleFont mb-3 text-white">
                      {product.productName}
                    </h3>
                    <p className="text-sm leading-relaxed mb-4 text-gray-200">
                      {product.des}
                    </p>
                    <div className="flex items-center justify-center gap-4">
                      <span className="text-xl font-bold text-red-800">
                        ${product.price}
                      </span>
                      {product.badge && (
                        <span className="bg-red-800 px-2 py-1 text-xs font-bold rounded-full text-white">
                          FEATURED
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div 
        className="text-center mt-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
        >
          <Link 
            to="/shop" 
            className="inline-block bg-primeColor text-white px-8 py-3 font-titleFont font-semibold rounded-lg hover:bg-black hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
          >
            View Complete Catalog
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Portfolio;
