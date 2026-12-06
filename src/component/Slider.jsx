import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import bannerImg1 from "../assets/bannerImg1.jpg";
import bannerImg2 from "../assets/bannerImg2.jpg";
import bannerImg3 from "../assets/bannerImg3.jpg";

const Slider = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 my-6">
      <Carousel
        autoPlay={true}
        infiniteLoop={true}
        showThumbs={false}
        showStatus={false}
        interval={3000}
        className="rounded-2xl overflow-hidden shadow-lg bg-base-300"
      >
        <div className="aspect-[16/9] max-h-[520px] w-full flex items-center justify-center bg-black">
          <img
            src={bannerImg1}
            alt="GameHub Banner 1"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="aspect-[16/9] max-h-[520px] w-full flex items-center justify-center bg-black">
          <img
            src={bannerImg2}
            alt="GameHub Banner 2"
            className="w-full h-full object-contain"
          />
        </div>
        <div className="aspect-[16/9] max-h-[520px] w-full flex items-center justify-center bg-black">
          <img
            src={bannerImg3}
            alt="GameHub Banner 3"
            className="w-full h-full object-contain"
          />
        </div>
      </Carousel>
    </div>
  );
};

export default Slider;