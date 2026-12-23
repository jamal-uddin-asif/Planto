"use client";
import Container from "./Container";
import Image from "next/image";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { usePathname, useRouter } from "next/navigation";
import Navlink from "../buttons/Navlink";
import { useState } from "react";
import { MdRestaurantMenu } from "react-icons/md";

const nestedRoute = [
  "Plant types",
  "Indoor Plants",
  "Outdoor Plants",
  "Succulents",
];

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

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
      <li className="">
        <Navlink href={"/"}>Home</Navlink>
      </li>

      <li>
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
        </select>
      </li>
      <li>
        <Navlink href={"/more"}>More</Navlink>
      </li>
      <li>
        <Navlink href={"/contact"}>Contact</Navlink>
      </li>
    </>
  );

  const handleSidebar = () => {
    setIsOpen(!isOpen);
  };

  console.log({ isOpen });

  return (
    <div className="relative bg-background   py-6 text-text">
      <Container>
        <div className="flex justify-between items-center">
          {/* start  */}
          <div className="flex items-center">
            <Image
              width={10}
              height={10}
              className="h-10 w-10"
              src={"/assets/nav-flant.png"}
              alt="plant"
            />
            <p className="text-xl font-bold">Planto.</p>
          </div>
          {/* middle */}
          <div className="md:block hidden">
            <ul className="flex justify-around gap-4">{links}</ul>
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

            <button className="md:hidden" onClick={handleSidebar}>
              <HiOutlineMenuAlt3 />
            </button>

          {/* mobile nav  */}
            <div
              className={`${isOpen ? "translate-x-0" : "translate-x-full"} transition-all z-100  fixed  top-0 right-0 bg-secondary  p-2 rounded-sm h-screen w-screen`}
            >
              <div className="flex justify-end p-2">
                <span
                  onClick={() => setIsOpen(!isOpen)}
                  className="hover:bg-surface-hover rounded-full p-1"
                >
                  <MdRestaurantMenu size={30} color="red" />
                </span>
              </div>
              <ul className="*:p-2 *:hover:bg-surface-hover">{links}</ul>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Header;
