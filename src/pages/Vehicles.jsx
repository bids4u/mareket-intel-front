import { useState } from "react";

export default function Vehicles() {
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [searched, setSearched] = useState(false);

  const vehicles = {
    Toyota: {
      Corolla: {
        years: ["2018", "2019", "2020"],
        image:
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
      },
      Hilux: {
        years: ["2017", "2018", "2021"],
        image:
          "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d",
      },
    },
    Ford: {
      Ranger: {
        years: ["2019", "2020", "2021"],
        image:
          "https://images.unsplash.com/photo-1493238792000-8113da705763",
      },
      Focus: {
        years: ["2016", "2017", "2018"],
        image:
          "https://images.unsplash.com/photo-1502877338535-766e1452684a",
      },
    },
  };

  const vehicleParts = [
    {
      name: "Brake Pads",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    },
    {
      name: "Brake Rotors",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    },
    {
      name: "Oil Filter",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
    {
      name: "Air Filter",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
    {
      name: "Cabin Filter",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
    {
      name: "Spark Plugs",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    },
  ];

  const models = make ? Object.keys(vehicles[make]) : [];
  const years =
    make && model ? vehicles[make][model].years : [];

  const handleSearch = () => {
    if (!make || !model || !year) return;
    setSearched(true);
  };

  const vehicleImage =
    make && model ? vehicles[make][model].image : "";

  return (
    <div className="space-y-10">

      {/* TITLE */}
      <h1 className="text-2xl font-semibold">
        Vehicle Explorer
      </h1>

      {/* SEARCH */}
      <div
        className={`bg-white rounded-xl shadow p-6 transition-all ${
          searched ? "" : "max-w-3xl mx-auto"
        }`}
      >

        <p className="text-gray-500 mb-4">
          Select a vehicle to explore compatible parts.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">

          <select
            value={make}
            onChange={(e) => {
              setMake(e.target.value);
              setModel("");
              setYear("");
            }}
            className="border rounded px-3 py-2"
          >
            <option value="">Select Make</option>
            {Object.keys(vehicles).map((make) => (
              <option key={make}>{make}</option>
            ))}
          </select>

          <select
            value={model}
            onChange={(e) => {
              setModel(e.target.value);
              setYear("");
            }}
            disabled={!make}
            className="border rounded px-3 py-2"
          >
            <option value="">Select Model</option>
            {models.map((model) => (
              <option key={model}>{model}</option>
            ))}
          </select>

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            disabled={!model}
            className="border rounded px-3 py-2"
          >
            <option value="">Select Year</option>
            {years.map((year) => (
              <option key={year}>{year}</option>
            ))}
          </select>

          <button
            onClick={handleSearch}
            className="bg-orange-500 text-white rounded px-4 py-2 hover:bg-orange-600 transition"
          >
            Search
          </button>

        </div>

      </div>

      {/* RESULTS */}

      {searched && (
        <div className="space-y-6">

          {/* VEHICLE CARD */}
          <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row gap-6 items-center">

            <img
              src={vehicleImage}
              alt="vehicle"
              className="w-full md:w-80 rounded-lg"
            />

            <div>

              <h2 className="text-xl font-semibold mb-2">
                {make} {model} {year}
              </h2>

              <p className="text-gray-500 mb-1">
                KType: KT20341
              </p>

              <p className="text-gray-500">
                Engine: 1.8L Petrol
              </p>

            </div>

          </div>

          {/* PARTS GRID */}

          <div className="bg-white rounded-xl shadow p-6">

            <h3 className="text-lg font-semibold mb-4">
              Compatible Parts
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

              {vehicleParts.map((part) => (
                <div
                  key={part.name}
                  className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg cursor-pointer transition"
                >

                  <img
                    src={part.image}
                    className="h-32 w-full object-cover"
                  />

                  <div className="p-3 font-medium text-center">
                    {part.name}
                  </div>

                </div>
              ))}

            </div>

          </div>

        </div>
      )}

    </div>
  );
}