export default function VehicleDetail() {
  return (
    <div>

      <h1 className="text-2xl font-semibold mb-6">
        Vehicle Details
      </h1>

      <div className="grid grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold mb-2">Vehicle Information</h3>
          <p>Make: Toyota</p>
          <p>Model: Corolla</p>
          <p>Year: 2018</p>
          <p>KType: KT-20341</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="font-semibold mb-2">Supported Categories</h3>
          <p>Brake Pads</p>
          <p>Brake Rotors</p>
          <p>Oil Filters</p>
        </div>

      </div>

    </div>
  );
}