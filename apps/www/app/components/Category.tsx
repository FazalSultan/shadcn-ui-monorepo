import React from "react";
import Image from "next/image";
import { UserRound } from 'lucide-react';
const CardDetails = [
  {
    imgurl: "/irland.jpg",
    title:
      "Prison Shares Rise As U.S. Eyes More Migrant Family Detention Space",
    testDescripton:
      "Create a layout that fits the screen of an IOS. Users should see primary content without zooming or scrolling horizontally",
    usernmae: "Jimy Ramirez",
    date: new Date(),
  },
  {
    imgurl: "/irland2.jpg",
    title: "Mexican Airline Volaris Offers Free Flight for Separated Children",
    testDescripton:
      "Create a layout that fits the screen of an IOS. Users should see primary content without zooming or scrolling horizontally",
    usernmae: "Jimmy Anderson",
    date: new Date(),
  },
  {
    imgurl: "/irland3.jpg",
    title: "Unnecessary And Unacceptable Delta Responds",
    testDescripton:
      "Create a layout that fits the screen of an IOS. Users should see primary content without zooming or scrolling horizontally",
    usernmae: "Nels Okwle",
    date: new Date(),
  },
  {
    imgurl: "/irland4.webp",
    title: "An Inspirational Guide to Every Cruising Destination",
    testDescripton:
      "Create a layout that fits the screen of an IOS. Users should see primary content without zooming or scrolling horizontally",
    usernmae: "Robert Ytaker",
    date: new Date(),
  },
  {
    imgurl: "/hawii.jpg",
    title: "An Inspirational Guide to Every Cruising Destination",
    testDescripton:
      "Create a layout that fits the screen of an IOS. Users should see primary content without zooming or scrolling horizontally",
    usernmae: "Robert Ytaker",
    date: new Date(),
  },
  {
    imgurl: "/rivermountain.jpg",
    title: "Unnecessary And Unacceptable Delta Responds",
    testDescripton:
      "Create a layout that fits the screen of an IOS. Users should see primary content without zooming or scrolling horizontally",
    usernmae: "Nels Okwle",
    date: new Date(),
  },
];

const Category = () => {
  return (
    <div className="main-category-layout py-10">
      {/* Top Heading */}
      <h3 className="text-4xl font-bold bg-gradient-to-l from-[#d34258] via-[#9f279d] to-[#700fd9] bg-clip-text text-transparent text-center mb-5">
        Browsing Category
      </h3>

      {/* Navigation */}
      <nav className="mb-10">
        <ul className="flex justify-center items-center gap-6 font-semibold">
          <li>
            <a href="#topdestination" className="hover:text-[#9f279d] transition">
              Top Destination
            </a>
          </li>
          <li>
            <a href="#luxarytrips" className="hover:text-[#9f279d] transition">
              Luxury Trips
            </a>
          </li>
        </ul>
      </nav>

      {/* Luxury Trips Section */}
      <section
        id="luxarytrips"
        className="py-14 bg-gradient-to-l from-[#d34258] via-[#9f279d] to-[#700fd9] px-5"
      >
        <h3 className="text-4xl text-white text-center font-bold mb-10">
          Luxury Trips
        </h3>

        {/* Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
          {CardDetails.map((val, index) => (
            <div
              className="resort bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden"
              key={index}
            >
              <Image
                src={val.imgurl}
                alt="resort"
                width={400}
                height={300}
                className="object-cover w-full h-[250px]"
              />
              <div className="card-description p-5">
                <h4 className="font-bold text-xl mb-3">{val.title}</h4>
                <p className="text-sm text-gray-600 mb-4">{val.testDescripton}</p>
                <div className="text-sm text-gray-500 flex items-center gap-1">
                  <UserRound />  {val.usernmae} 
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Category;
