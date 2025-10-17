"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils" // optional if you use the shadcn ui utils



export default function NavLink({ href, children}
    : {
        href : string;
        children : React.ReactNode;
    }
) {
  const pathname = usePathname()
  const isActive = pathname === href

  return (
    <div
      className={cn(
        "font-clash sm:text-sm text-xs flex items-center  justify-center  rounded-2xl active:bg-primary active:text-black px-4 py-1 font-semibold text-white text-md",
        isActive ? "bg-primary text-black" : "hover:text-[#d8d4d4]"
      )}
    >
      {children}
    </div>
  )
}
