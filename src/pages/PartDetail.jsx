export default function PartDetail() {
  return (
    <div>

      <h1 className="text-2xl font-semibold mb-6">
        Part Details
      </h1>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold mb-3">Vehicle</h3>
          <p>Toyota Corolla 2018</p>
          <p>KType: KT-20341</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold mb-3">Part Information</h3>
          <p>Category: Brake Pads</p>
          <p>Part ID: BP-20431</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow col-span-2">
          <h3 className="font-semibold mb-3">OEM Numbers</h3>

          <div className="flex gap-2">
            <span className="bg-gray-200 px-3 py-1 rounded">04465-YZZR3</span>
            <span className="bg-gray-200 px-3 py-1 rounded">04465-0D140</span>
          </div>

        </div>

      </div>

    </div>
  );
}