import React from "react";
import Button from "../buttons/Button";
import Image from "next/image";
import { FaAngleRight } from "react-icons/fa";

const Banner = () => {
  return (
    <div className="grid grid-cols-12 grid-rows-6 text-text  border-green-800 border-8 z-10 ">
      {/* left  */}
      <div
        className="border-4 border-gray-500 p-4 
     col-span-full sm:col-span-8 space-y-3"
      >
        <h1 className="text-8xl font-semibold opacity-75">Breath Natureal </h1>
        <p className="font-medium opacity-75">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Pariatur
          quibusdam possimus perspiciatis odio eligendi. Magni harum eius quod,
          cum corrupti consequatur, quia iusto
        </p>
        {/* buttons  */}
        <div className="flex  gap-6 items-center">
          <Button label={"Explare"} type={"button"} variant={"opacity-75"} />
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
      </div>
      {/* fight  */}
      <div className=" p-4 border col-span-full sm:col-span-4 ">
        <div className="border space-y-2 opacity-75 p-8">
          <p>Trendy House Plant</p>
          <div className="flex justify-between items-center ">
            <h2 className="text-3xl opacity-75">Calathea plant</h2>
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
