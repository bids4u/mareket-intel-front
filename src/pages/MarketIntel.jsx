export default function MarketIntel() {
  const features = [
    {
      title: "OEM Cross References",
      desc: "Map OEM numbers to aftermarket parts and competitor equivalents.",
      icon: "🔗",
    },
    {
      title: "Competitor Insights",
      desc: "Identify which manufacturers and suppliers compete in each category.",
      icon: "📊",
    },
    {
      title: "Vehicle Coverage",
      desc: "Analyze which vehicles and KTypes are supported by each product.",
      icon: "🚗",
    },
    {
      title: "Category Intelligence",
      desc: "Explore which product categories dominate the aftermarket ecosystem.",
      icon: "⚙️",
    },
  ];

  return (
    <div className="space-y-10">

      {/* HEADER */}

      <div className="bg-white rounded-xl shadow p-8">

        <h1 className="text-3xl font-semibold mb-3">
          Automotive Market Intelligence
        </h1>

        <p className="text-gray-600 max-w-3xl">
          This platform provides suppliers and manufacturers with deep insights
          into the automotive aftermarket ecosystem. By connecting vehicles,
          categories, parts, OEM numbers, competitor products, manufacturers,
          and suppliers, businesses can analyze market coverage, discover
          competitor strategies, and identify product opportunities within the
          Australian automotive market.
        </p>

      </div>

      {/* FEATURE HIGHLIGHTS */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">

        {features.map((feature) => (
          <div
            key={feature.title}
            className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition"
          >

            <div className="text-3xl mb-3">
              {feature.icon}
            </div>

            <h3 className="font-semibold mb-1">
              {feature.title}
            </h3>

            <p className="text-sm text-gray-500">
              {feature.desc}
            </p>

          </div>
        ))}

      </div>

      {/* ANALYTICS DASHBOARD */}

      <div className="grid md:grid-cols-2 gap-6">

        <AnalyticsCard title="OEM vs Competitor Mapping" />

        <AnalyticsCard title="Manufacturer Coverage" />

        <AnalyticsCard title="Category Distribution" />

        <AnalyticsCard title="Vehicle Coverage" />

      </div>

    </div>
  );
}

/* ---------- COMPONENT ---------- */

function AnalyticsCard({ title }) {
  return (
    <div className="bg-white h-72 rounded-xl shadow hover:shadow-lg transition flex flex-col">

      <div className="border-b p-4 font-semibold">
        {title}
      </div>

      <div className="flex-1 flex items-center justify-center text-gray-400">
        Analytics Chart Placeholder
      </div>

    </div>
  );
}