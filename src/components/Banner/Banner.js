import React, { useState } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import { paginationItems } from "../../constants";

const Banner = () => {
  const [dotActive, setDocActive] = useState(0);
  
  // Use first 3 products from paginationItems for banner with video backgrounds
  const bannerProducts = paginationItems.slice(0, 3).map((product, index) => ({
    ...product,
    videoSrc: `/hero${index + 1}.mp4`,
    slideIndex: index
  }));
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    beforeChange: (prev, next) => {
      setDocActive(next);
    },
    appendDots: (dots) => (
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: dotActive === 1 ? "91%" : "7%", // Center in empty space for second slide
          transform: dotActive === 1 ? "translateY(-50%) translateX(-50%)" : "translateY(-50%)",
        }}
      >
        <ul style={{ margin: "0px" }}> {dots} </ul>
      </div>
    ),
    customPaging: (i) => (
      <div
        style={
          i === dotActive
            ? {
                width: "30px",
                color: "#262626",
                borderRight: "3px #262626 solid",
                padding: "8px 0",
                cursor: "pointer",
              }
            : {
                width: "30px",
                color: "transparent",
                borderRight: "3px white solid",
                padding: "8px 0",
                cursor: "pointer",
              }
        }
      >
        0{i + 1}
      </div>
    ),
    responsive: [
      {
        breakpoint: 576,
        settings: {
          dots: true,
          appendDots: (dots) => (
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: dotActive === 1 ? "80%" : "2%", // Center in empty space for second slide on mobile
                transform: dotActive === 1 ? "translateY(-50%) translateX(-50%)" : "translateY(-50%)",
              }}
            >
              <ul style={{ margin: "0px" }}> {dots} </ul>
            </div>
          ),
          customPaging: (i) => (
            <div
              style={
                i === dotActive
                  ? {
                      width: "25px",
                      color: "#262626",
                      borderRight: "3px #262626 solid",
                      cursor: "pointer",
                      fontSize: "12px",
                    }
                  : {
                      width: "25px",
                      color: "transparent",
                      borderRight: "3px white solid",
                      cursor: "pointer",
                      fontSize: "12px",
                    }
              }
            >
              0{i + 1}
            </div>
          ),
        },
      },
    ],
  };
  return (
    <div className="w-full bg-white">
      <Slider {...settings}>
        {bannerProducts.map((product, index) => {
          // Determine video position based on slide index
          const getVideoPosition = (slideIndex) => {
            switch(slideIndex) {
              case 0: return 'right center'; // First video: right
              case 1: return 'left center';  // Second video: left
              case 2: return 'right center'; // Third video: right (back to normal)
              default: return 'center center';
            }
          };

          return (
            <Link key={product._id} to={`/product/${product.productName.toLowerCase().split(" ").join("")}`} state={{ item: product }}>
              <div className="relative cursor-pointer overflow-hidden">
                <div className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">

                  {/* Video Background - Higher Z-Index */}
                  <video
                    className="absolute inset-0 w-full h-full object-contain bg-gray-50 z-20"
                    style={{ objectPosition: getVideoPosition(product.slideIndex) }}
                    autoPlay
                    loop
                    muted
                    playsInline
                  >
                    <source src={product.videoSrc} type="video/mp4" />
                    {/* Fallback for browsers that don't support video */}
                    <div className="w-full h-full bg-gradient-to-r from-gray-100 to-gray-200 flex items-center justify-center text-gray-600 text-lg">
                      {product.img}
                    </div>
                  </video>
                  
                  {/* Subtle overlay for better video visibility */}
                  <div className="absolute inset-0 bg-black/10 z-30" />

                  {/* Bottom Gradient for better contrast */}
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent z-30" />
                </div>
              </div>
            </Link>
          );
        })}
      </Slider>
    </div>
  );
};

export default Banner;
