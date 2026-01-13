"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

const NavLink = ({ children, href }: { children: ReactNode; href: string }) => {
  const pathname = usePathname();

  return (
    <Link href={href} className={`${pathname.includes(href) && "active"}`}>
      {children}
    </Link>
  );
};

export default NavLink;
