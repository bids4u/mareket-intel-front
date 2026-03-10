export default function FilterBar({
  search,
  setSearch,
  children
}) {
  return (
    <div className="flex items-center justify-between mb-4">

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search..."
        className="border px-3 py-2 rounded-md w-64"
      />

      <div className="flex gap-2">
        {children}
      </div>

    </div>
  );
}