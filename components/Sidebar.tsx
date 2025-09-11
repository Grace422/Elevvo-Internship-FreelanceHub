"use client"
import { LayoutDashboard, Folder, Settings, User } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Sidebar() {
    const pathname = usePathname();
    const Links = [
        {
            name: "Dashboard",
            icon: LayoutDashboard,
            href: "/"
        },
        {
            name: "Projects",
            icon: Folder,
            href: "/project"
        },
        {
            name: "Settings",
            icon: Settings,
            href: "/settings"
        },
        {
            name: "Profile",
            icon: User,
            href: "/profile"
        }
    ]
  return (
    <div className=" hidden lg:flex flex-col gap-8 py-8 min-h-screen w-70 bg-gray-300 justify-between">
      <div className="gap-10 flex flex-col">
        <div className="px-8">
          <h1 className="text-3xl font-bold text-slate-900">FreelanceHub</h1>
        </div>
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2 px-4">
            {Links.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                    <Link
                    href={link.href}
                    key={index}
                    className={`whitespace-nowrap py-4 px-2 font-medium text-sm transition-colors flex gap-2 items-center ${
                isActive
                  ? 'bg-slate-800 rounded-lg text-white'
                  : 'border-transparent text-black hover:text-slate-500'
              }`}
                >
                    <link.icon />
                    <span className="text-lg font-medium">{link.name}</span>
                </Link>
                )
            })}
          </div>
        </div>
      </div>
      <div className="items-center flex px-4">
        <button className="rounded-xl bg-amber-800 text-white text-xl font-bold py-2 px-12 w-full">
          Logout
        </button>
      </div>
    </div>
  );
}
