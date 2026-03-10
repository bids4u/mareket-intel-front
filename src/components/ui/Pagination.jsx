export default function Pagination() {
  return (
    <div className="flex items-center gap-2">

      <button className="px-3 py-1 border rounded">
        Prev
      </button>

      <button className="px-3 py-1 border rounded bg-orange-500 text-white">
        1
      </button>

      <button className="px-3 py-1 border rounded">
        2
      </button>

      <button className="px-3 py-1 border rounded">
        3
      </button>

      <button className="px-3 py-1 border rounded">
        Next
      </button>

    </div>
  );
}