export default function ChartPlaceholder({ title }) {
  return (
    <div className="bg-white rounded-lg shadow h-64 flex flex-col">

      <div className="border-b p-4 font-semibold">
        {title}
      </div>

      <div className="flex-1 flex items-center justify-center text-gray-400">
        Chart Placeholder
      </div>

    </div>
  );
}