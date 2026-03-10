import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", path: "/" },
  { name: "Vehicles", path: "/vehicles" },
  { name: "Categories", path: "/categories" },
  { name: "Parts Database", path: "/parts" },
  { name: "Market Intelligence", path: "/market-intelligence" },
];

export default function PublicSidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white flex flex-col">

      <div className="p-6 text-xl font-bold border-b border-gray-700">
        AutoIntel
      </div>

      <nav className="flex-1 p-4 space-y-2">

        {menu.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `block px-4 py-2 rounded-lg text-sm ${
                isActive
                  ? "bg-orange-500 text-white"
                  : "text-gray-400 hover:bg-gray-800"
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}

      </nav>

    </aside>
  );
}