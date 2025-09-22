import React from "react";
import { BsSuitHeartFill } from "react-icons/bs";
import { GiReturnArrow } from "react-icons/gi";
import { FaShoppingCart } from "react-icons/fa";
import { MdOutlineLabelImportant } from "react-icons/md";
import { motion } from "framer-motion";
import Image from "../../designLayouts/Image";
import Badge from "./Badge";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../../redux/orebiSlice";

const Product = (props) => {
  const dispatch = useDispatch();
  const _id = props.productName;
  const idString = (_id) => {
    return String(_id).toLowerCase().split(" ").join("");
  };
  const rootId = idString(_id);

  const navigate = useNavigate();
  const productItem = props;
  const handleProductDetails = () => {
    navigate(`/product/${rootId}`, {
      state: {
        item: productItem,
      },
    });
  };
  return (
    <motion.div 
      className="w-full relative group cursor-pointer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
    >
      <div className="max-w-80 max-h-80 relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-500">
        <div className="relative overflow-hidden bg-gray-50">
          <motion.div
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <Image className="w-full h-full object-cover transition-transform duration-500" imgSrc={props.img} />
          </motion.div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
          
          <div className="absolute top-6 left-8">
            {props.badge && <Badge text="New" />}
          </div>
        </div>
        
        {/* Enhanced Action Menu */}
        <motion.div 
          className="w-full h-32 absolute bg-white -bottom-[130px] group-hover:bottom-0 duration-700 shadow-lg"
          initial={{ y: 130 }}
          whileHover={{ y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <ul className="w-full h-full flex flex-col items-end justify-center gap-2 font-titleFont px-2 border-l border-r">
            <motion.li 
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ scale: 1.02, x: -5 }}
              transition={{ duration: 0.2 }}
            >
              Compare
              <motion.span
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.3 }}
              >
                <GiReturnArrow />
              </motion.span>
            </motion.li>
            <motion.li
              onClick={() =>
                dispatch(
                  addToCart({
                    _id: props._id,
                    name: props.productName,
                    quantity: 1,
                    image: props.img,
                    badge: props.badge,
                    price: props.price,
                    colors: props.color,
                  })
                )
              }
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ scale: 1.02, x: -5 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
            >
              Add to Cart
              <motion.span
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.2 }}
              >
                <FaShoppingCart />
              </motion.span>
            </motion.li>
            <motion.li
              onClick={handleProductDetails}
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ scale: 1.02, x: -5 }}
              transition={{ duration: 0.2 }}
            >
              View Details
              <motion.span 
                className="text-lg"
                whileHover={{ scale: 1.2 }}
                transition={{ duration: 0.2 }}
              >
                <MdOutlineLabelImportant />
              </motion.span>
            </motion.li>
            <motion.li 
              className="text-[#767676] hover:text-primeColor text-sm font-normal border-b-[1px] border-b-gray-200 hover:border-b-primeColor flex items-center justify-end gap-2 hover:cursor-pointer pb-1 duration-300 w-full"
              whileHover={{ scale: 1.02, x: -5 }}
              transition={{ duration: 0.2 }}
            >
              Add to Wish List
              <motion.span
                whileHover={{ scale: 1.2, color: "#ff4757" }}
                transition={{ duration: 0.2 }}
              >
                <BsSuitHeartFill />
              </motion.span>
            </motion.li>
          </ul>
        </motion.div>
      </div>
      
      {/* Enhanced Product Info */}
      <motion.div 
        className="max-w-80 py-6 flex flex-col gap-1 border-[1px] border-t-0 px-4 bg-white rounded-b-lg"
        whileHover={{ backgroundColor: "#f8f9fa" }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center justify-between font-titleFont">
          <motion.h2 
            className="text-lg text-primeColor font-bold group-hover:text-[#262626] transition-colors duration-300"
            whileHover={{ x: 3 }}
            transition={{ duration: 0.2 }}
          >
            {props.productName}
          </motion.h2>
          <motion.p 
            className="text-[#767676] text-[16px] font-semibold group-hover:text-primeColor transition-colors duration-300"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.2 }}
          >
            ${props.price}
          </motion.p>
        </div>
        <div>
          <p className="text-[#767676] text-[14px] group-hover:text-[#555] transition-colors duration-300">{props.color}</p>
        </div>
        
        {/* Bottom border animation */}
        <motion.div 
          className="w-0 h-0.5 bg-primeColor group-hover:w-full transition-all duration-500 mt-2"
        />
      </motion.div>
    </motion.div>
  );
};

export default Product;
