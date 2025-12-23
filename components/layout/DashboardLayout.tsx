"use client";

import React, { useState, ReactNode, useEffect } from "react";
import { LogOut, Search, LayoutDashboard, BarChart3 } from "lucide-react";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation"; // import ekle

interface DashboardLayoutProps {
  children: ReactNode;
  onSearch?: (value: string) => void;
  onNewTask?: () => void; //EKLEMEK ZORUNDAYIZ
}

export default function DashboardLayout({
  children,
  onSearch,
  onNewTask,
}: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [activeMenu, setActiveMenu] = useState("search");
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/tasks/stats")) {
      setActiveMenu("stats");
    } else if (pathname.startsWith("/tasks")) {
      setActiveMenu("dashboard");
    }
  }, [pathname]);

  const menuItems = [
    { id: "dashboard", icon: <LayoutDashboard size={22} /> },
    { id: "stats", icon: <BarChart3 size={22} /> },
  ];

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* ---------- NAVBAR ---------- */}
      <header className="sticky top-0 z-10 bg-white shadow-md">
        <div
          className={`
      flex items-center justify-between gap-4
      px-4 py-3 transition-all duration-300
      ${isCollapsed ? "pl-24" : "pl-72"}
    `}
        >
          {/* SEARCH BAR */}
          <div className="hidden md:flex items-center gap-2 bg-gray-400 px-2 py-2 rounded-lg w-1/3 ml-40">
            <Search size={20} className="text-gray-500" />
            <input
              type="text"
              placeholder="Görevlerde ara..."
              onChange={(e) => onSearch?.(e.target.value)}
              className="bg-transparent outline-none w-full text-sm"
            />
          </div>

          {/* YENI TASK BUTTON - Navbar içinde */}
          <button
            onClick={() => onNewTask?.()}
            className="
        flex items-center gap-2
        bg-purple-700 hover:bg-purple-800 
        text-gray-900 font-medium 
        px-4 py-1 rounded-full shadow-sm 
        transition
        ml-auto
      "
          >
            <span className="text-lg">+</span>
            Yeni Task
          </button>

          {/* Sağ Profil - Logout */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                localStorage.removeItem("token");
                router.push("/");
              }}
              className="p-2 rounded-full hover:bg-red-100 text-purple-700"
            >
              <LogOut size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* ---------- SIDEBAR ---------- */}
      <aside
        className={`
          fixed top-0 left-0 h-full bg-white border-r shadow-xl z-50
          transition-all duration-300 flex flex-col items-center py-6
          ${isCollapsed ? "w-20" : "w-64"}
        `}
      >
        {/* Logo */}
        <div className="bg-gray-700 text-white font-bold w-10 h-10 rounded-xl flex items-center justify-center mb-10">
          TM
        </div>

        {/* Aç / Kapa Butonu */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="
            absolute -right-3 top-10 
            bg-purple-600 text-white w-6 h-6 
            rounded-full flex items-center justify-center shadow-md
            hover:bg-purple-700 transition
          "
        >
          {isCollapsed ? ">" : "<"}
        </button>

        {/* Menü */}
        <nav className="flex flex-col gap-4 w-full mt-4 items-center">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveMenu(item.id);

                if (item.id === "dashboard") {
                  router.push("/tasks");
                } else if (item.id === "stats") {
                  router.push("/tasks/stats"); // buraya yönlendirmeyi ekledik
                }
              }}
              className={`
        flex items-center gap-3 w-full px-7 py-3 rounded-xl
        transition-all duration-200
        ${
          activeMenu === item.id
            ? "bg-purple-100 text-purple-600 font-semibold"
            : "hover:bg-purple-50 text-gray-600"
        }
      `}
            >
              <span>{item.icon}</span>
              {!isCollapsed && (
                <span className="text-sm font-medium capitalize">
                  {item.id}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Logout */}
        <div className="mt-auto mb-6 w-full">
          <button
            onClick={() => {
              localStorage.removeItem("token");
              router.push("/");
            }}
            className={`
      flex items-center w-full px-4 py-3 rounded-xl 
      hover:bg-purple-50 transition text-gray-600

      ${isCollapsed ? "justify-center" : "gap-3"}
    `}
          >
            <LogOut size={22} className="text-purple-600" />

            {!isCollapsed && (
              <span className="text-sm font-medium">Logout</span>
            )}
          </button>
        </div>
      </aside>

      {/* ---------- İÇERİK ---------- */}
      <main
        className={`
          flex-1 p-6 transition-all duration-300
          ${isCollapsed ? "ml-20" : "ml-64"}
        `}
      >
        {children}
      </main>
    </div>
  );
}
