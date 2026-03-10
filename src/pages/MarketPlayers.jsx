import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function MarketPlayers() {
  const [activeTab, setActiveTab] = useState("manufacturers");
  const navigate = useNavigate();

  const manufacturers = [
    { name: "Bosch", logo: "https://logo.clearbit.com/bosch.com" },
    { name: "Denso", logo: "https://logo.clearbit.com/denso.com" },
    { name: "Brembo", logo: "https://logo.clearbit.com/brembo.com" },
    { name: "Valeo", logo: "https://logo.clearbit.com/valeo.com" },
    { name: "NGK", logo: "https://logo.clearbit.com/ngkntk.com" },
    { name: "Continental", logo: "https://logo.clearbit.com/continental.com" },
  ];

  const suppliers = [
    {
      name: "Repco",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940",
    },
    {
      name: "Burson Auto Parts",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940",
    },
    {
      name: "Supercheap Auto",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940",
    },
    {
      name: "NAPA Auto Parts",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940",
    },
  ];

  const items =
    activeTab === "manufacturers" ? manufacturers : suppliers;

  return (
    <div className="space-y-8">

      {/* TITLE */}
      <h1 className="text-2xl font-semibold">
        Market Players
      </h1>

      <p className="text-gray-500">
        Explore manufacturers and suppliers in the automotive
        aftermarket ecosystem.
      </p>

      {/* TABS */}

      <div className="flex gap-4 border-b">

        <button
          onClick={() => setActiveTab("manufacturers")}
          className={`pb-2 ${
            activeTab === "manufacturers"
              ? "border-b-2 border-orange-500 text-orange-500"
              : "text-gray-500"
          }`}
        >
          Manufacturers
        </button>

        <button
          onClick={() => setActiveTab("suppliers")}
          className={`pb-2 ${
            activeTab === "suppliers"
              ? "border-b-2 border-orange-500 text-orange-500"
              : "text-gray-500"
          }`}
        >
          Suppliers
        </button>

      </div>

      {/* GRID */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {items.map((item) => (
          <div
            key={item.name}
            onClick={() =>
              navigate(
                `/parts?${
                  activeTab === "manufacturers"
                    ? "manufacturer"
                    : "supplier"
                }=${item.name}`
              )
            }
            className="bg-white rounded-xl shadow hover:shadow-xl transition cursor-pointer p-6 flex flex-col items-center overflow-hidden"
          >

            {activeTab === "manufacturers" ? (
              <img
                src={item.logo}
                alt={item.name}
                className="h-12 mb-3"
              />
            ) : (
              <img
                src={item.image}
                alt={item.name}
                className="h-32 w-full object-cover mb-3"
              />
            )}

            <p className="font-medium text-center">
              {item.name}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}