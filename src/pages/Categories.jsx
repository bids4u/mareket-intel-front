import { useNavigate } from "react-router-dom";

export default function Categories() {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Brake Pads",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    },
    {
      name: "Brake Rotors",
      image:
        "https://images.unsplash.com/photo-1583267746897-2cf415887172",
    },
    {
      name: "Oil Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
    {
      name: "Air Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
  ];

  return (
    <div className="space-y-8">

      <h1 className="text-2xl font-semibold">
        Category Explorer
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {categories.map((category) => (
          <div
            key={category.name}
            onClick={() =>
              navigate(`/parts?category=${category.name}`)
            }
            className="bg-white rounded-xl shadow hover:shadow-xl transition cursor-pointer overflow-hidden"
          >

            <img
              src={category.image}
              alt={category.name}
              className="h-40 w-full object-cover"
            />

            <div className="p-4 text-center font-medium">
              {category.name}
            </div>

          </div>
        ))}

      </div>

    </div>
  );
}