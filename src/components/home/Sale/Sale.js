import React from "react";
import { Link } from "react-router-dom";
import Spline from '@splinetool/react-spline';

const Sale = () => {
  return (
    <div className="py-20 flex flex-col md:flex-row items-center justify-between gap-4 lg:gap-10">
      <div className="w-full md:w-3/4 lg:w-3/5 h-full">
        <div className="h-96 md:h-[500px] w-full bg-gray-200 flex items-center justify-center text-gray-600 text-lg relative overflow-hidden rounded-lg">
          <Spline
            scene="https://prod.spline.design/mjTgreCZtZMN4xgq/scene.splinecode" 
            className="w-full h-full"
          />
          {/* Prevent Spline click interaction */} 
          <div 
            className="absolute inset-0 z-5"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          ></div>
          {/* Cover Spline watermark */}
          <div className="absolute bottom-2 right-2 w-64 h-12 bg-black/20 backdrop-blur-md rounded-lg z-10 flex items-center justify-center border border-white/20">
            <span className="text-sm font-extrabold text-white tracking-widest font-mono drop-shadow-lg">
              Explore The Future With Us
            </span>
          </div>
        </div>
      </div>
      <div className="w-full md:w-1/4 lg:w-2/5 h-auto flex flex-col gap-4 lg:gap-10">
        <div className="h-1/2 w-full">
          <Link to="/shop">
            <div className="h-40 w-full bg-gray-200 flex items-center justify-center text-gray-600 text-lg">
              image here
            </div>
          </Link>
        </div>
        <div className="h-1/2 w-full">
          <Link to="/shop">
            <div className="h-40 w-full bg-gray-200 flex items-center justify-center text-gray-600 text-lg">
              image here
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Sale;
