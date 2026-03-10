import { useState, useRef, useEffect } from "react";
import { NavLink, Link } from "react-router-dom";

export default function PublicHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef();

  const menu = [
    { name: "Dashboard", path: "/" },
    { name: "Vehicles", path: "/vehicles" },
    { name: "Categories", path: "/categories" },
    { name: "Parts", path: "/parts" },
    { name: "Market Players", path: "/market-players" },
    { name: "Market Intelligence", path: "/market-intelligence" },
  ];

  /* CLOSE MOBILE MENU ON OUTSIDE CLICK */

  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMobileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClick);

    return () =>
      document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="bg-white border-b sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4">

        <div className="flex items-center justify-between h-16">

          {/* Logo */}

          <Link
            to="/"
            className="text-lg font-bold text-orange-500"
          >
            AutoIntel
          </Link>

          {/* Desktop Navigation */}

          <nav className="hidden md:flex items-center gap-6">

            {menu.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </nav>

          {/* Right Side */}

          <div className="hidden md:flex items-center gap-4">

            {/* Search */}

            <div className="flex items-center border rounded-md px-3 py-1 text-sm bg-gray-50">

              <span className="text-gray-400">🔍</span>

              <input
                placeholder="Search vehicles, parts..."
                className="bg-transparent outline-none ml-2"
              />

            </div>

            {/* Login */}

            <Link
              to="/login"
              className="bg-orange-500 text-white px-4 py-2 rounded-md text-sm hover:bg-orange-600 transition"
            >
              Login
            </Link>

          </div>

          {/* Mobile Menu Button */}

          <button
            className="md:hidden text-xl"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? "✕" : "☰"}
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      <div
        ref={menuRef}
        className={`md:hidden border-t bg-white overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96" : "max-h-0"
        }`}
      >

        <div className="flex flex-col p-4 gap-3">

          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `text-sm font-medium ${
                  isActive
                    ? "text-orange-500"
                    : "text-gray-700"
                }`
              }
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}

          <Link
            to="/login"
            className="bg-orange-500 text-white py-2 rounded text-center mt-2"
            onClick={() => setMobileOpen(false)}
          >
            Login
          </Link>

        </div>

      </div>

    </header>
  );
}