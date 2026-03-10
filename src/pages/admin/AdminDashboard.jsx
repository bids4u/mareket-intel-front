export default function AdminDashboard() {
  const stats = [
    {
      label: "Parts Added",
      value: "1,200",
      icon: "🧩",
      color: "text-blue-500",
    },
    {
      label: "Suppliers",
      value: "42",
      icon: "🏭",
      color: "text-green-500",
    },
    {
      label: "Manufacturers",
      value: "18",
      icon: "🏢",
      color: "text-purple-500",
    },
    {
      label: "Pending Approvals",
      value: "6",
      icon: "⏳",
      color: "text-orange-500",
    },
  ];

  return (
    <div className="space-y-8">

      {/* PAGE TITLE */}

      <h1 className="text-2xl font-semibold text-gray-800">
        Admin Dashboard
      </h1>

      {/* STATS GRID */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}

      </div>

    </div>
  );
}

/* STAT CARD */

function StatCard({ label, value, icon, color }) {
  return (
    <div
      className="
        bg-white
        p-6
        rounded-xl
        shadow-sm
        hover:shadow-md
        transition
        flex
        items-center
        justify-between
      "
    >

      <div>

        <p className="text-gray-500 text-sm">
          {label}
        </p>

        <p className="text-2xl font-bold text-gray-800 mt-1">
          {value}
        </p>

      </div>

      <div
        className={`text-3xl ${color}`}
      >
        {icon}
      </div>

    </div>
  );
}