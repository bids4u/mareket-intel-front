export default function Reports() {
  return (
    <div>

      <h1 className="text-2xl font-semibold mb-6">
        Reports
      </h1>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white h-64 rounded shadow flex items-center justify-center text-gray-400">
          Vehicle Coverage Report
        </div>

        <div className="bg-white h-64 rounded shadow flex items-center justify-center text-gray-400">
          OEM vs Competitor Report
        </div>

      </div>

    </div>
  );
}