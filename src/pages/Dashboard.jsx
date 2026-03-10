import { useState } from "react";
import { useNavigate } from "react-router-dom";
import CardCarousel from "../components/ui/CardCarousel";
import CarouselCard from "../components/ui/CarouselCard";
import FeaturedCarousel from "../components/ui/FeaturedCarousel";
import FeaturedCard from "../components/ui/FeaturedCard";

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!search) return;
    navigate(`/parts?search=${search}`);
  };

  /* FEATURED VEHICLES */

  const featuredVehicles = [
    {
      name: "Toyota Corolla",
      description: "Australia's most popular sedan",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70",
    },
    {
      name: "Ford Ranger",
      description: "Top selling pickup truck",
      image:
        "https://images.unsplash.com/photo-1493238792000-8113da705763",
    },
    {
      name: "Mazda CX-5",
      description: "Best selling SUV category",
      image:
        "https://images.unsplash.com/photo-1549924231-f129b911e442",
    },
  ];

  /* TOP PARTS */

  const topParts = [
    {
      name: "Brake Pads",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400",
    },
    {
      name: "Brake Rotors",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=400",
    },
    {
      name: "Oil Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e?w=400",
    },
    {
      name: "Air Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e?w=400",
    },
  ];

  const categories = [
    {
      name: "Braking System",
      image:
        "https://images.unsplash.com/photo-1613214149922-4a3c75a5a7b1?w=400",
    },
    {
      name: "Engine Components",
      image:
        "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=400",
    },
    {
      name: "Filters",
      image:
        "https://images.unsplash.com/photo-1581091012184-7c5b5c0f5f2e?w=400",
    },
    {
      name: "Suspension",
      image:
        "https://images.unsplash.com/photo-1583267746897-2cf415887172?w=400",
    },
  ];

  const manufacturers = [
    { name: "Bosch", logo: "https://logo.clearbit.com/bosch.com" },
    { name: "Denso", logo: "https://logo.clearbit.com/denso.com" },
    { name: "Brembo", logo: "https://logo.clearbit.com/brembo.com" },
    { name: "Valeo", logo: "https://logo.clearbit.com/valeo.com" },
  ];

  const suppliers = [
    {
      name: "Repco",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400",
    },
    {
      name: "Burson Auto",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400",
    },
    {
      name: "Supercheap Auto",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400",
    },
    {
      name: "NAPA Auto",
      image:
        "https://images.unsplash.com/photo-1565043666747-69f6646db940?w=400",
    },
  ];

  return (
    <div className="space-y-16">

      {/* HERO */}

      <section
        className="relative rounded-2xl overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/40"></div>

        <div className="relative z-10 p-12 text-white max-w-3xl">

          <h1 className="text-4xl font-bold mb-4">
            Automotive Market Intelligence
          </h1>

          <p className="text-gray-200 mb-6">
            Discover vehicles, OEM numbers, parts suppliers and manufacturers
            across the Australian automotive market.
          </p>

          <div className="flex flex-col md:flex-row gap-3">

            <input
              placeholder="Search vehicles, OEM numbers, parts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-4 py-3 rounded text-black"
            />

            <button
              onClick={handleSearch}
              className="bg-orange-500 hover:bg-orange-600 transition px-6 py-3 rounded"
            >
              Search
            </button>

          </div>

        </div>
      </section>

      {/* STATS */}

      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <StatCard label="Vehicles" value="4,210" />
        <StatCard label="Categories" value="58" />
        <StatCard label="Parts" value="128,430" />
        <StatCard label="Manufacturers" value="320" />
      </section>

      {/* FEATURED VEHICLES */}

      <FeaturedCarousel
        title="Featured Vehicles"
        items={featuredVehicles}
        renderCard={(item) => (
          <FeaturedCard
            image={item.image}
            title={item.name}
            description={item.description}
            onClick={() => navigate(`/vehicles/${item.name}`)}
          />
        )}
      />

      {/* TOP PARTS */}

      <CardCarousel
        title="Top Vehicle Parts"
        items={topParts}
        onViewAll={() => navigate("/parts")}
        renderCard={(item) => (
          <CarouselCard
            image={item.image}
            title={item.name}
            onClick={() => navigate(`/parts?category=${item.name}`)}
          />
        )}
      />

      {/* CATEGORIES */}

      <CardCarousel
        title="Top Categories"
        items={categories}
        onViewAll={() => navigate("/categories")}
        renderCard={(item) => (
          <CarouselCard
            image={item.image}
            title={item.name}
            onClick={() => navigate(`/categories/${item.name}`)}
          />
        )}
      />

      {/* MANUFACTURERS */}

      <LogoGrid
        title="Top Manufacturers"
        items={manufacturers}
        onClick={(item) => navigate(`/manufacturers/${item.name}`)}
      />

      {/* SUPPLIERS */}

      <CardCarousel
        title="Top Suppliers"
        items={suppliers}
        onViewAll={() => navigate("/suppliers")}
        renderCard={(item) => (
          <CarouselCard
            image={item.image}
            title={item.name}
            onClick={() => navigate(`/suppliers/${item.name}`)}
          />
        )}
      />

    </div>
  );
}

/* COMPONENTS */

function LogoGrid({ title, items, onClick }) {
  return (
    <section>

      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-semibold">{title}</h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

        {items.map((item) => (
          <div
            key={item.name}
            onClick={() => onClick(item)}
            className="bg-white rounded-xl shadow hover:shadow-xl transition cursor-pointer p-6 flex flex-col items-center"
          >

            <img
              src={item.logo}
              alt={item.name}
              className="h-10 mb-3"
            />

            <p className="font-medium">{item.name}</p>

          </div>
        ))}

      </div>

    </section>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition">

      <p className="text-gray-500 text-sm">{label}</p>

      <p className="text-2xl font-bold">{value}</p>

    </div>
  );
}