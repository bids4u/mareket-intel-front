export default function TableToolbar({
  title,
  description,
  actionLabel,
  onAction,
  children,
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

      {/* LEFT SIDE */}
      <div>

        <h1 className="text-2xl font-semibold text-gray-800">
          {title}
        </h1>

        {description && (
          <p className="text-sm text-gray-500 mt-1">
            {description}
          </p>
        )}

      </div>

      {/* RIGHT SIDE */}

      <div className="flex items-center gap-3">

        {/* extra actions like export */}
        {children}

        {actionLabel && (
          <button
            onClick={onAction}
            className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition"
          >
            {actionLabel}
          </button>
        )}

      </div>

    </div>
  );
}