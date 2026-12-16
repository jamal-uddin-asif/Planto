import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const Navlink = ({ href, children }) => {
  const pathname = usePathname();
  return (
    <Link
      className={(pathname === href && "text-text-subtle").toString()}
      href={href}
    >
      {children}
    </Link>
  );
};

export default Navlink;
