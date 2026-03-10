import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // placeholder login
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">

      {/* LEFT IMAGE PANEL */}

      <div
        className="hidden md:flex w-1/2 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7')",
        }}
      >
        <div className="bg-black/60 w-full flex items-center justify-center text-white p-10">

          <div className="max-w-md">

            <h2 className="text-3xl font-bold mb-4">
              Automotive Market Intelligence
            </h2>

            <p className="text-gray-200">
              Explore vehicle compatibility, OEM cross-references,
              competitor products, and supplier insights across
              the Australian automotive aftermarket.
            </p>

          </div>

        </div>
      </div>

      {/* LOGIN FORM */}

      <div className="flex-1 flex items-center justify-center bg-gray-100 p-6">

        <div className="bg-white shadow-xl rounded-xl w-full max-w-md p-8">

          {/* LOGO / TITLE */}

          <h1 className="text-2xl font-semibold mb-2 text-center">
            Welcome Back
          </h1>

          <p className="text-gray-500 text-center mb-6">
            Sign in to access the Market Intelligence Platform
          </p>

          <form onSubmit={handleLogin} className="space-y-4">

            {/* EMAIL */}

            <div>
              <label className="text-sm text-gray-600">
                Email
              </label>

              <input
                type="email"
                required
                className="w-full border rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="you@example.com"
              />
            </div>

            {/* PASSWORD */}

            <div>
              <label className="text-sm text-gray-600">
                Password
              </label>

              <input
                type="password"
                required
                className="w-full border rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-orange-500"
                placeholder="••••••••"
              />
            </div>

            {/* REMEMBER */}

            <div className="flex justify-between items-center text-sm">

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <button
                type="button"
                className="text-orange-500 hover:underline"
              >
                Forgot password?
              </button>

            </div>

            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 transition text-white py-2 rounded-md"
            >
              Sign In
            </button>

          </form>

          {/* ROLES */}

          <div className="mt-6 text-center text-sm text-gray-500">

            Access roles:
            <span className="ml-2 font-medium">
              Admin • Supplier • Manufacturer
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}