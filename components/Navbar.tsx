"use client";
import {
  BellRing,
  X,
  Menu,
  LayoutDashboard,
  Folder,
  Settings,
  User,
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleNotif = () => {
    setIsOpen(!isOpen);
  };
  const closeNotif = () => {
    setIsOpen(false);
  };
  const openMenu = () => {
    setOpen(!open);
  };
  const closeMenu = () => {
    setOpen(false);
  };
  const pathname = usePathname();
  const Links = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      href: "/",
    },
    {
      name: "Projects",
      icon: Folder,
      href: "/project",
    },
    {
      name: "Settings",
      icon: Settings,
      href: "/settings",
    },
    {
      name: "Profile",
      icon: User,
      href: "/profile",
    },
  ];
  return (
    <div className="flex justify-between items-center px-4 bg-amber-200 w-full h-16 relative">
      <div className="w-1/3 flex gap-2 items-center justify-center">
        {!open ? (
          <Menu className="lg:hidden" size={44} onClick={openMenu} />
        ) : (
          <X className="lg:hidden" size={44} onClick={closeMenu} />
        )}
        <div>
          {open && (
            <div className="absolute top-16 left-0 min-h-screen w-54 bg-white">
              <div className="flex flex-col gap-2 px-4">
                {Links.map((link, index) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      href={link.href}
                      key={index}
                      onClick={closeMenu}
                      className={`whitespace-nowrap py-4 px-2 font-medium text-sm transition-colors flex gap-2 items-center ${
                        isActive
                          ? "bg-amber-800 rounded-lg text-white"
                          : "border-transparent text-black-500 hover:text-amber-500"
                      }`}
                    >
                      <link.icon />
                      <span className="text-lg font-medium">{link.name}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
        <input
          type="search"
          className="border rounded-lg px-4 py-2 border-black w-full"
          placeholder="Search"
        />
      </div>
      <div className="flex gap-4 items-center">
        {!isOpen ? (
          <BellRing onClick={toggleNotif} />
        ) : (
          <X onClick={closeNotif} />
        )}
        <img
          src="/woman.jpeg"
          alt="avatar"
          className="w-10 h-10 rounded-full hover:border-3 hover:border-amber-800"
        />
        <div>
          {isOpen && (
            <div className="absolute top-16 right-4 w-64 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
              <div className="p-4">
                <h3 className="text-lg font-bold mb-2">Notifications</h3>
                <ul className="space-y-2">
                  <li className="text-sm text-gray-700">
                    You have a new message from John.
                  </li>
                  <li className="text-sm text-gray-700">
                    Your project "Website Redesign" has been approved.
                  </li>
                  <li className="text-sm text-gray-700">
                    Reminder: Meeting with client at 3 PM.
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
