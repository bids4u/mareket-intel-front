import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-10">

      <div className="max-w-7xl mx-auto px-4 py-10">

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

          {/* PLATFORM */}
          <div>
            <h3 className="font-semibold mb-3">
              Platform
            </h3>

            <ul className="space-y-2 text-sm text-gray-600">

              <li>
                <Link to="/vehicles">Vehicles</Link>
              </li>

              <li>
                <Link to="/categories">Categories</Link>
              </li>

              <li>
                <Link to="/parts">Parts Database</Link>
              </li>

              <li>
                <Link to="/market-intelligence">
                  Market Intelligence
                </Link>
              </li>

            </ul>
          </div>

          {/* DATA */}
          <div>
            <h3 className="font-semibold mb-3">
              Data
            </h3>

            <ul className="space-y-2 text-sm text-gray-600">

              <li>OEM Cross References</li>
              <li>Competitor Parts</li>
              <li>Manufacturers</li>
              <li>Suppliers</li>

            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="font-semibold mb-3">
              Company
            </h3>

            <ul className="space-y-2 text-sm text-gray-600">

              <li>About</li>
              <li>Contact</li>
              <li>Careers</li>
              <li>Privacy Policy</li>

            </ul>
          </div>

          {/* BRAND */}
          <div>

            <h3 className="text-lg font-bold text-orange-500 mb-2">
              AutoIntel
            </h3>

            <p className="text-sm text-gray-600">
              Automotive market intelligence platform for exploring
              vehicles, parts, manufacturers and suppliers across
              Australia.
            </p>

          </div>

        </div>

        {/* BOTTOM BAR */}

        <div className="border-t mt-8 pt-6 text-sm text-gray-500 flex flex-col md:flex-row justify-between">

          <p>
            © {new Date().getFullYear()} AutoIntel. All rights
            reserved.
          </p>

          <p>
            Built for the Australian Automotive Market
          </p>

        </div>

      </div>

    </footer>
  );
}