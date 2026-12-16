import Image from "next/image";
import React from "react";

const Button = ({ label, variant, type, icon }) => {
  return (
    <button type={type} className={`px-6 py-1 outline rounded-sm ${variant}`}>
      <div>{icon && <Image src={icon} width={20} height={20} alt="" />}</div>
      {label}
    </button>
  );
};

export default Button;
