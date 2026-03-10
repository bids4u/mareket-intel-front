export default function Badge({
  children,
  color = "gray",
}) {
  const colors = {
    gray: "bg-gray-200 text-gray-700",
    orange: "bg-orange-100 text-orange-600",
    green: "bg-green-100 text-green-600",
    blue: "bg-blue-100 text-blue-600",
  };

  return (
    <span
      className={`px-2 py-1 text-xs rounded ${colors[color]}`}
    >
      {children}
    </span>
  );
}