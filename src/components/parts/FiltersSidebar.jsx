export default function FiltersSidebar() {
  return (
    <div className="w-64 bg-white rounded-xl shadow p-5 space-y-6">

      <h3 className="font-semibold">Filters</h3>

      <div>
        <p className="text-sm font-medium mb-2">Category</p>

        <select className="border w-full rounded px-2 py-1">
          <option>Brake Pads</option>
          <option>Brake Rotors</option>
          <option>Oil Filters</option>
        </select>
      </div>

      <div>
        <p className="text-sm font-medium mb-2">Manufacturer</p>

        <select className="border w-full rounded px-2 py-1">
          <option>Bosch</option>
          <option>Denso</option>
          <option>Brembo</option>
        </select>
      </div>

      <div>
        <p className="text-sm font-medium mb-2">Supplier</p>

        <select className="border w-full rounded px-2 py-1">
          <option>Repco</option>
          <option>Burson</option>
        </select>
      </div>

    </div>
  );
}