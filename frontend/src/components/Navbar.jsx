import { UserButton } from "@clerk/react";
import { BookIcon, LayoutDashboardIcon, SparkleIcon } from "lucide-react";
import React from "react";
import { Link, useLocation } from "react-router";

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;
  return (
    <nav className="bg-base-100/80 backdrop-blur-md  z-50 sticky top-0 border-b border-primary/20 shadow-lg">
      <div className="max-w-7xl mx-auto p-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to={"/"}
          className="group flex items-center gap-3 hover:scale-105 transition-transform duration-200"
        >
          <div className="size-10 rounded-xl bg-linear-to-r from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
            <SparkleIcon className="size-4 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-xl bg-linear-to-t from-primary via-secondary to-accent bg-clip-text text-transparent font-mono tracking-wider">
              LeetArena
            </span>
            <span className="text-xs text-base-content/50 font-semibold -mt-1">
              Code Together
            </span>
          </div>
        </Link>
        {/* Another Side */}
        <div className="flex items-center gap-2">
          {/* Problems Link */}
          <Link
            to={"/problems"}
            className={`px-4 py-2.5 transition-all duration-200 rounded-lg 
                    ${isActive("/problems") ? "bg-primary text-primary-content" : "hover:bg-base-200 text-base-content/70 hover:text-base-content"}`}
          >
            <div className="flex items-center gap-x-2.5">
              <BookIcon className="size-4 " />
              <span className="font-medium hidden sm:inline">Problems</span>
            </div>
          </Link>
          {/* Dashboard */}
          <Link
            to={"/dashboard"}
            className={`px-4 py-2.5 transition-all duration-200 rounded-lg 
                    ${isActive("/dashboard") ? "bg-primary text-primary-content" : "hover:bg-base-200 text-base-content/70 hover:text-base-content"}`}
          >
            <div className="flex items-center gap-x-2.5">
              <LayoutDashboardIcon className="size-4 " />
              <span className="font-medium hidden sm:inline">Dashboard</span>
            </div>
          </Link>
          <div className="ml-3 mt-2">
            <UserButton />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
