export default function PartsGrid({ parts }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

      {parts.map((part) => (
        <div
          key={part.id}
          className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden"
        >

          <img
            src={part.image}
            className="h-36 w-full object-cover"
          />

          <div className="p-4">

            <h4 className="font-medium mb-1">
              {part.name}
            </h4>

            <p className="text-sm text-gray-500">
              {part.category}
            </p>

          </div>

        </div>
      ))}

    </div>
  );
}