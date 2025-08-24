"use client";
import React from "react";
import Slider from "react-slick";
import Image from "next/image";

const destinations = [
  { imgurl: "/balkan.jpg", title: "The Balkan Peninsula" },
  { imgurl: "/bali.jpg", title: "Bali Indonesia" },
  { imgurl: "/indoneisabali.jpg", title: "Hawaii USA" },
  { imgurl: "/hawii.jpg", title: "Netherland Peninsula" },
];

function MiniSlider() {
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 1000,
    autoplaySpeed: 3000,
    cssEase: "ease-in-out",
    responsive: [
      {
        breakpoint: 1024, // tablet
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 640, // mobile
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="slider-container py-14 mx-3">
      <Slider {...settings}>
        {destinations.map((val, index) => (
          <div key={index} className="px-3">
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-[1.03] transition-transform duration-300">
              <Image
                src={val.imgurl}
                alt={val.title}
                height={300}
                width={400}
                className="object-cover w-full h-[250px]"
              />
              <div className="p-4 bg-gradient-to-r from-purple-500 to-pink-500">
                <p className="text-xl font-bold text-white text-center">
                  {val.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default MiniSlider;
