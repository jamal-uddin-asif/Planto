import React from "react";
import Button from "../buttons/Button";
import Image from "next/image";
import { FaAngleRight } from "react-icons/fa";
import { GoStarFill } from "react-icons/go";

const Banner = () => {
  return (
    <div className="grid grid-cols-12  grid-rows-6 text-text z-10 ">
      {/* left  */}
      <div
        className="p-4  col-span-full sm:col-span-7 md:col-span-8  space-y-3  
     "
      >
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl  font-semibold opacity-75">Breath Natureal </h1>
        <p className="font-medium text-sm sm:text-md opacity-75">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Pariatur
          quibusdam possimus perspiciatis odio eligendi. Magni harum eius quod,
          cum corrupti consequatur, quia iusto
        </p>
        {/* buttons  */}
        <div className="flex  gap-6 items-center">
          <Button label={"Explore"} type={"button"} variant={"opacity-75"} />
          <div className="flex items-center gap-2">
            <div className="border p-2 rounded-full flex justify-center ">
              <Image
                className=""
                alt=""
                src={"/assets/playIcon.png"}
                width={14}
                height={14}
              />
            </div>
            <p className="opacity-75"> Live Demo...</p>
          </div>
        </div>

        <div className="md:mt-20  border border-gray-600  max-w-sm p-6 rounded-2xl space-y-3 bg-white/5">
          <div className="flex items-center gap-4">
            <div>
              <Image
                src={"/assets/users/user1.png"}
                alt="user"
                width={20}
                height={20}
                className="w-5 "
              />
            </div>
            <div>
              <h2 className="">
                <small>alena Patel</small>
              </h2>
              <ul className="flex gap-2 items-center text-sm">
                {[...Array(5).keys()].map((key) => (
                  <li key={key}>
                    <GoStarFill size={10} color="gold" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-sm">
            {" "}
            Non nihil quo quas nisi voluptatibus itaque sequi, error aspernatur,
            sint aperiam, vitae corrupti? Qui enim
          </p>
        </div>
      </div>
      {/* fight  */}
      <div className="p-4  col-span-full sm:col-span-5 md:col-span-4  ">
        <div
          className="relative 
        
        bg-white/10 rounded-3xl  pt-40  border-2 border-gray-500 space-y-2 opacity-75 p-8"
        >
          {/* absolute components  start*/}
          <div className="">
            <Image
              alt="Flower"
              src={"/assets/Full-er-top.png"}
              width={300}
              height={300}
              className="absolute rounded-full -top-18  left-1/2 -translate-x-1/2 z-100  "
            />
            {/* <div className="absolute w-[80%] -top-6 rounded-b-full p-1 border-b-2 border-red-500 ">lsfjls;d</div> */}
          </div>
          {/* absolute components  end*/}
          <p>Trendy House Plant</p>
          <div className="flex justify-between items-center ">
            <h2 className="text-2xl opacity-75">Calathea plant</h2>
            <FaAngleRight />
          </div>
          <div>
            <Button label={"Buy Now"} />
          </div>
          <div className=" flex gap-2 justify-center items-center">
            <div className="border w-2"></div>
            <div className="border w-1"></div>
            <div className="border w-1"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
