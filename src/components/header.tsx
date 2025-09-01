"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Wand2, Search, Bot, Building, Car } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

export function Header() {
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Flights", icon: <Wand2 className="h-4 w-4" /> },
    { href: "/hotels", label: "Hotels", icon: <Building className="h-4 w-4" /> },
    { href: "/car-hire", label: "Car hire", icon: <Car className="h-4 w-4" /> },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-white" style={{ fontFamily: "'Pacifico', serif" }}>FlyHigh</span>
          </Link>
          <nav className="hidden md:flex items-center gap-2 bg-black/20 p-1 rounded-full">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} passHref>
                <Button asChild variant={pathname === link.href ? "secondary" : "ghost"} className="text-white hover:bg-white/10 hover:text-white rounded-full">
                  <span>
                    {link.icon}
                    {link.label}
                  </span>
                </Button>
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-2">
            <Link href="/itinerary-planner" passHref>
                <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">
                    <Bot className="h-4 w-4" />
                    Itinerary Planner
                </Button>
            </Link>
            <Link href="/classic" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 text-white hover:bg-white/10">
                <Search className="h-4 w-4" />
                Classic Search
            </Link>
          <div className="flex gap-2 items-center cursor-pointer h-full px-2 rounded-lg hover:bg-gray-700/50 relative">
            <div className="w-5 h-3 flex items-center justify-center">
              <i className="ri-flag-fill text-blue-400"></i>
            </div>
            <span className="text-sm font-medium text-white">USD</span>
            <i className="ri-arrow-down-s-line text-gray-300"></i>
          </div>
          <button className="font-semibold rounded-md flex items-center justify-center cursor-pointer transition-all duration-300 whitespace-nowrap text-white bg-gradient-to-r from-[#FF6B35] to-[#FF8800] hover:shadow-lg before:content-[''] before:absolute before:inset-0 before:bg-transparent before:transition-all before:hover:bg-white/20 relative px-3 py-1.5 text-sm w-20 h-9">
            Login
          </button>
        </div>
        <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="bg-transparent text-white border-white/50 hover:bg-white/10">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="mt-8 flex flex-col gap-4">
                  <nav className="flex flex-col gap-2">
                    {navLinks.map((link) => (
                       <Link key={link.href} href={link.href} passHref>
                         <Button asChild variant={pathname === link.href ? "secondary" : "ghost"} className="w-full justify-start">
                          <span>
                            {link.icon}
                            {link.label}
                          </span>
                         </Button>
                       </Link>
                    ))}
                  </nav>
                  <Link href="/itinerary-planner" passHref>
                     <Button variant="ghost" className="w-full justify-start">
                        <Bot className="h-4 w-4" />
                        Itinerary Planner
                     </Button>
                   </Link>
                   <Link href="/classic" className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full justify-start">
                      <Search className="h-4 w-4" />
                      Classic Search
                   </Link>
                  <div className="flex gap-2 items-center cursor-pointer px-2 py-2 rounded-lg hover:bg-gray_700/50 relative">
                    <div className="w-5 h-3 flex items-center justify-center">
                      <i className="ri-flag-fill text-blue-400"></i>
                    </div>
                    <span className="text-sm font-medium">USD</span>
                    <i className="ri-arrow-down-s-line text-gray-300 ml-auto"></i>
                  </div>
                  <button className="font-semibold rounded-md flex items-center justify-center cursor-pointer transition-all duration-300 whitespace-nowrap text-white bg-gradient-to-r from-[#FF6B35] to-[#FF8800] hover:shadow-lg relative px-3 py-1.5 text-sm h-9 w-full">
                    Login
                  </button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
      </div>
    </header>
  );
}
