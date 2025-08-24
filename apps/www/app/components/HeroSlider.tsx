"use client";
import React from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Image from "next/image";

const heroSlider = [
  {
    imgurl: "/mountain.jpg",
    description: "Explore the Majestic Mountains",
    intro: "Discover breathtaking hiking trails and snowy peaks.",
  },
  {
    imgurl: "/river.jpg",
    description: "Relax by the Serene Rivers",
    intro: "Experience calm waters, perfect for boating and picnics.",
  },
  {
    imgurl: "/rivermountain.jpg",
    description: "Where Rivers Meet Mountains",
    intro: "Witness stunning landscapes where nature blends perfectly.",
  },
  {
    imgurl: "/hawii.jpg",
    description: "Adventure Awaits in the Highlands",
    intro: "A paradise for explorers, photographers, and adventurers.",
  },
];

const HeroSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    arrows: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="slider-container relative overflow-hidden  shadow-lg">
      <Slider {...settings}>
        {heroSlider.map((value, index) => (
          <div className="relative" key={index}>
            <Image
              src={value.imgurl}
              alt="Mountain"
              width={500}
              height={500}
              className="object-cover w-full h-[400px] md:h-[600px]"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center">
              <p className="text-white text-2xl md:text-4xl font-bold">
                {value.description}
              </p>
              <p className="text-white text-2xl md:text-2xl font-bold">
                {value.intro}
              </p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default HeroSlider;
