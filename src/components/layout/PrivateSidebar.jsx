import { NavLink } from "react-router-dom";
import { useState } from "react";

import {
  LayoutDashboard,
  Car,
  Layers,
  Package,
  Truck,
  Factory,
  BarChart3,
  Bot,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const adminMenu = [
  {
    section: "Management",
    items: [
      { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
      { name: "Vehicles", path: "/admin/vehicles", icon: Car },
      { name: "Categories", path: "/admin/categories", icon: Layers },
      { name: "Parts", path: "/admin/parts/create", icon: Package },
    ],
  },
  {
    section: "Market Players",
    items: [
      { name: "Suppliers", path: "/admin/suppliers", icon: Truck },
      { name: "Manufacturers", path: "/admin/manufacturers", icon: Factory },
    ],
  },
  {
    section: "Analytics",
    items: [
      { name: "Reports", path: "/admin/reports", icon: BarChart3 },
      { name: "AI Analytics", path: "/admin/ai-chat", icon: Bot },
    ],
  },
];

export default function PrivateSidebar({ open, setOpen }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
  fixed md:static z-50
  h-screen
  bg-gray-900 text-white
  transform transition-all duration-300
  flex flex-col overflow-visible
  ${collapsed ? "w-20" : "w-64"}
  ${open ? "translate-x-0" : "-translate-x-full"}
  md:translate-x-0
  `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-800">
          {!collapsed && (
            <div className="text-lg font-bold text-orange-500">AutoIntel</div>
          )}

          <button
            className="text-gray-400 hover:text-white"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-6">
          {adminMenu.map((group) => (
            <div key={group.section}>
              {!collapsed && (
                <p className="text-xs uppercase text-gray-500 px-3 mb-2">
                  {group.section}
                </p>
              )}

              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.name}
                      to={item.path}
                      end={item.path === "/admin"}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        `group relative flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition
                        ${
                          isActive
                            ? "bg-orange-500 text-white"
                            : "text-gray-400 hover:bg-gray-800 hover:text-white"
                        }`
                      }
                    >
                      {/* Icon */}
                      <Icon size={18} />

                      {/* Label */}
                      {!collapsed && <span>{item.name}</span>}

                      {/* Tooltip */}
                      {collapsed && (
                        <span
                          className="
    absolute left-16
    top-1/2 -translate-y-1/2
    bg-gray-800 text-white text-xs
    px-2 py-1 rounded
    shadow-lg
    opacity-0 group-hover:opacity-100
    transition
    whitespace-nowrap
    pointer-events-none
    z-50
    "
                        >
                          {item.name}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-gray-800 text-xs text-gray-500">
            Automotive Intelligence v1.0
          </div>
        )}
      </aside>
    </>
  );
}
