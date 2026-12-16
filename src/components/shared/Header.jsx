"use client";
import React, { useState } from "react";
import Container from "./Container";
import Link from "next/link";
import Image from "next/image";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { usePathname, useRouter } from "next/navigation";
import Navlink from "../buttons/Navlink";

const nestedRoute = [
  "Plant types",
  "Indoor Plants",
  "Outdoor Plants",
  "Succulents",
];

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();

  const activeRoute = nestedRoute.some((route) => {
    // console.log(route.trim().split(""));
    return;
  });

  console.log({ activeRoute });

  const handleChange = (e) => {
    e.preventDefault();

    const val = e.target.value;
    const path = val.split(" ")[0].toLowerCase();

    if (e.target.value) {
      router.push(`/${path}`);
    }
  };
  const links = (
    <>
      <li className="flex justify-around gap-4">
        <Navlink href={"/"}>Home</Navlink>

        <select
          onChange={handleChange}
          value={pathname.slice(1)}
          name="plant-type"
          id="plant-type"
          className={``}
        >
          {nestedRoute.map((route) => (
            <option
              key={route}
              className="text-text-muted"
              value={route === "Plant types" ? "" : route}
              disabled={route === "Plant types"}
            >
              {route}
            </option>
          ))}
          {/* <option className="text-text-muted" value="" disabled>
            Plant types
          </option>
          <option className="text-text-muted" value="indoor">
            Indoor Plants
          </option>
          <option className="text-text-muted" value="outdoor">
            Outdoor Plants
          </option>
          <option className="text-text-muted" value="succulents">
            Succulents
          </option> */}
        </select>
        <Navlink href={"/more"}>More</Navlink>
        <Navlink href={"/contact"}>Contact</Navlink>
      </li>
    </>
  );
  return (
    <div className="bg-background   py-6 text-text">
      <Container>
        <div className="flex justify-between items-center">
          {/* start  */}
          <div className="flex items-center">
            <img className="h-10" src={"/assets/nav-flant.png"} alt="plant" />
            <p className="text-xl font-bold">Planto.</p>
          </div>
          {/* middle */}
          <div className="md:block hidden">
            <ul>{links}</ul>
          </div>
          {/* end */}
          <div className="flex gap-6 ">
            <Image
              width={"20"}
              height={"20"}
              alt=""
              src={"/assets/search-icon.png"}
            />
            <Image width={"20"} height={"20"} alt="" src={"/assets/bag1.png"} />
            <HiOutlineMenuAlt3 />
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Header;
