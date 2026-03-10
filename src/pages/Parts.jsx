import PartsLayout from "../components/parts/PartsLayout";

export default function Parts() {

  const parts = [
    {
      id: 1,
      name: "Brake Pads",
      category: "Braking",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2",
    },
    {
      id: 2,
      name: "Brake Rotors",
      category: "Braking",
      image:
        "https://images.unsplash.com/photo-1583267746897-2cf415887172",
    },
    {
      id: 3,
      name: "Oil Filter",
      category: "Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
    {
      id: 2,
      name: "Brake Rotors",
      category: "Braking",
      image:
        "https://images.unsplash.com/photo-1583267746897-2cf415887172",
    },
    {
      id: 3,
      name: "Oil Filter",
      category: "Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
    {
      id: 2,
      name: "Brake Rotors",
      category: "Braking",
      image:
        "https://images.unsplash.com/photo-1583267746897-2cf415887172",
    },
    {
      id: 3,
      name: "Oil Filter",
      category: "Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
    {
      id: 2,
      name: "Brake Rotors",
      category: "Braking",
      image:
        "https://images.unsplash.com/photo-1583267746897-2cf415887172",
    },
    {
      id: 3,
      name: "Oil Filter",
      category: "Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e",
    },
  ];

  return (
    <div className="space-y-6">

      <h1 className="text-2xl font-semibold">
        Parts Database
      </h1>

      <PartsLayout parts={parts} />

    </div>
  );
}