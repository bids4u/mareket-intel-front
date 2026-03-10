import { useState, useMemo } from "react";
import TableHeader from "./TableHeader";
import Pagination from "./Pagination";
import EmptyState from "./EmptyState";

export default function DataTable({
  columns = [],
  data = [],
  rowKey = "id",
  pageSize = 10,
}) {
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState({});
  const [sortKey, setSortKey] = useState(null);
  const [sortDirection, setSortDirection] = useState("asc");
  const [page, setPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState([]);

  /* SORT */

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  /* SEARCH */

  const filteredData = useMemo(() => {
    let rows = [...data];

    if (search) {
      rows = rows.filter((row) =>
        columns.some((col) =>
          row[col.key]?.toString().toLowerCase().includes(search.toLowerCase()),
        ),
      );
    }

    Object.keys(filters).forEach((key) => {
      if (filters[key]) {
        rows = rows.filter((row) => row[key] === filters[key]);
      }
    });

    return rows;
  }, [search, filters, data, columns]);

  /* SORTING */

  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;

    return [...filteredData].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue < bValue) return sortDirection === "asc" ? -1 : 1;
      if (aValue > bValue) return sortDirection === "asc" ? 1 : -1;

      return 0;
    });
  }, [filteredData, sortKey, sortDirection]);

  /* PAGINATION */

  const totalPages = Math.ceil(sortedData.length / pageSize);

  const paginatedData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, page, pageSize]);

  /* ROW SELECTION */

  const toggleRow = (id) => {
    setSelectedRows((prev) =>
      prev.includes(id) ? prev.filter((r) => r !== id) : [...prev, id],
    );
  };

  const toggleAll = () => {
    if (selectedRows.length === paginatedData.length) {
      setSelectedRows([]);
    } else {
      setSelectedRows(paginatedData.map((r) => r[rowKey]));
    }
  };

  /* EXPORT CSV */

  const exportCSV = () => {
    const header = columns.map((c) => c.label).join(",");

    const rows = sortedData.map((row) =>
      columns.map((c) => row[c.key]).join(","),
    );

    const csv = [header, ...rows].join("\n");

    const blob = new Blob([csv], { type: "text/csv" });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "table-data.csv";
    a.click();
  };

  /* BULK DELETE */

  const deleteSelected = () => {
    alert("Delete rows: " + selectedRows.join(", "));
  };

  if (!data.length) {
    return <EmptyState message="No data available" />;
  }

  return (
    <div className="bg-white rounded-lg shadow">
      {/* TABLE CONTROLS */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 p-4 border-b">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="border rounded px-3 py-2 w-full md:w-64 focus:ring-2 focus:ring-orange-500"
        />

        <div className="flex gap-2">
          {selectedRows.length > 0 && (
            <button
              onClick={deleteSelected}
              className="border px-3 py-2 rounded text-red-600"
            >
              Delete ({selectedRows.length})
            </button>
          )}

          <button onClick={exportCSV} className="border px-3 py-2 rounded">
            Export CSV
          </button>
        </div>
      </div>

      {/* DESKTOP TABLE */}

      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3">
                <input
                  type="checkbox"
                  onChange={toggleAll}
                  checked={selectedRows.length === paginatedData.length}
                />
              </th>

              <TableHeader
                columns={columns}
                sortKey={sortKey}
                sortDirection={sortDirection}
                onSort={handleSort}
              />
            </tr>
          </thead>

          <tbody>
            {paginatedData.map((row) => (
              <tr key={row[rowKey]} className="border-b hover:bg-gray-50">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedRows.includes(row[rowKey])}
                    onChange={() => toggleRow(row[rowKey])}
                  />
                </td>

                {columns.map((col) => (
                  <td key={col.key} className="p-3">
                    {col.render ? col.render(row) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MOBILE CARDS */}

      <div className="md:hidden divide-y">
        {paginatedData.map((row) => (
          <div key={row[rowKey]} className="p-4 space-y-2">
            {columns.map((col) => (
              <div key={col.key} className="flex justify-between text-sm">
                <span className="text-gray-500">{col.label}</span>

                <span className="font-medium">{row[col.key]}</span>
              </div>
            ))}

            {columns.find((c) => c.key === "actions")?.render?.(row)}
          </div>
        ))}
      </div>

      {/* PAGINATION */}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}
