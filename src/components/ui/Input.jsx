export default function Input({
  label,
  error,
  className = "",
  ...props
}) {
  return (
    <div className="flex flex-col gap-1">

      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <input
        {...props}
        className={`border rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-orange-500 ${
          error ? "border-red-500" : ""
        } ${className}`}
      />

      {error && (
        <p className="text-red-500 text-xs">
          {error.message}
        </p>
      )}

    </div>
  );
}