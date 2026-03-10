export default function TableHeader({
  columns = [],
  sortKey,
  sortDirection,
  onSort,
}) {
  const handleSort = (col) => {
    if (!onSort || col.sortable === false) return;
    onSort(col.key);
  };

  return (
    <>
      {columns.map((col) => (
        <th
          key={col.key}
          onClick={() => handleSort(col)}
          className={`p-3 text-left text-xs uppercase text-gray-500 ${
            col.sortable === false ? "" : "cursor-pointer select-none"
          }`}
        >
          <div className="flex items-center gap-2">

            {col.label}

            {col.sortable !== false && (
              <span className="text-gray-400 text-xs">
                {sortKey === col.key
                  ? sortDirection === "asc"
                    ? "▲"
                    : "▼"
                  : "↕"}
              </span>
            )}

          </div>
        </th>
      ))}
    </>
  );
}