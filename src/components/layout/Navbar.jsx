import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar({ title, toggleSidebar }) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const profileRef = useRef();
  const notifRef = useRef();

  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  /* CLOSE DROPDOWNS ON OUTSIDE CLICK */

  useEffect(() => {
    function handleClick(e) {

      if (
        profileRef.current &&
        !profileRef.current.contains(e.target)
      ) {
        setProfileOpen(false);
      }

      if (
        notifRef.current &&
        !notifRef.current.contains(e.target)
      ) {
        setNotifOpen(false);
      }

    }

    document.addEventListener("mousedown", handleClick);

    return () =>
      document.removeEventListener("mousedown", handleClick);

  }, []);

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-4 md:px-6">

      {/* LEFT */}

      <div className="flex items-center gap-3">

        <button
          className="md:hidden text-gray-600 text-xl"
          onClick={toggleSidebar}
        >
          ☰
        </button>

        <h1 className="text-lg font-semibold text-gray-800">
          {title}
        </h1>

      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-4">

        {/* SEARCH */}

        <div className="hidden md:flex items-center border rounded-md px-3 py-1 text-sm bg-gray-50">

          <span className="text-gray-400">🔍</span>

          <input
            type="text"
            placeholder="Search vehicles, parts..."
            className="bg-transparent outline-none ml-2"
          />

        </div>

        {/* NOTIFICATIONS */}

        <div className="relative" ref={notifRef}>

          <button
            onClick={() => {
              setNotifOpen(!notifOpen);
              setProfileOpen(false);
            }}
            className="text-gray-500 text-lg relative"
          >
            🔔

            <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full px-1">
              3
            </span>

          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white border rounded-lg shadow-lg z-50 animate-fadeIn">

              <div className="p-3 border-b font-semibold">
                Notifications
              </div>

              <div className="max-h-64 overflow-y-auto">

                <NotificationItem
                  title="New supplier registered"
                  time="2 min ago"
                />

                <NotificationItem
                  title="Parts database updated"
                  time="10 min ago"
                />

                <NotificationItem
                  title="New competitor mapping added"
                  time="1 hour ago"
                />

              </div>

              <div className="p-2 text-center text-sm text-orange-500 hover:bg-gray-50 cursor-pointer">
                View All
              </div>

            </div>
          )}

        </div>

        {/* PROFILE */}

        <div className="relative" ref={profileRef}>

          <button
            onClick={() => {
              setProfileOpen(!profileOpen);
              setNotifOpen(false);
            }}
            className="flex items-center gap-2"
          >

            <div className="w-8 h-8 bg-orange-500 text-white flex items-center justify-center rounded-full text-sm font-semibold">
              JD
            </div>

          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white border rounded-lg shadow-lg z-50 animate-fadeIn">

              <div className="p-3 border-b">

                <p className="text-sm font-medium">
                  John Doe
                </p>

                <p className="text-xs text-gray-500">
                  admin@autointel.com
                </p>

              </div>

              <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
                Profile
              </button>

              <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">
                Settings
              </button>

              <div className="border-t">

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100"
                >
                  Logout
                </button>

              </div>

            </div>
          )}

        </div>

      </div>

    </header>
  );
}

/* ---------- Notification Component ---------- */

function NotificationItem({ title, time }) {
  return (
    <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition">

      <p className="text-sm">{title}</p>

      <p className="text-xs text-gray-500">
        {time}
      </p>

    </div>
  );
}