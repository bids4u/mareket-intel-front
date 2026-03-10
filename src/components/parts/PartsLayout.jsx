import FiltersSidebar from "./FiltersSidebar";
import PartsGrid from "./PartsGrid";
import Pagination from "../ui/Pagination";

export default function PartsLayout({ parts }) {
  return (
    <div className="flex gap-6">

      {/* LEFT FILTERS */}
      <FiltersSidebar />

      {/* RIGHT CONTENT */}
      <div className="flex-1 space-y-4">


        {/* PARTS GRID */}
        <PartsGrid parts={parts} />

        {/* BOTTOM PAGINATION */}
        <div className="flex justify-end">
          <Pagination />
        </div>

      </div>

    </div>
  );
}