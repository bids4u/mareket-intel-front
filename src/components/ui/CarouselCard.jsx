export default function CarouselCard({ image, title, onClick }) {
  return (
    <div
      onClick={onClick}
      className="
        bg-white
        rounded-xl
        shadow-sm
        hover:shadow-xl
        transition-all
        duration-300
        cursor-pointer
        overflow-hidden
        group
        hover:-translate-y-1
      "
    >
      {/* IMAGE */}

      <div className="h-36 overflow-hidden">

        <img
          src={image}
          alt={title}
          className="
            w-full h-full object-cover
            transition-transform duration-500
            group-hover:scale-110
          "
        />

      </div>

      {/* TITLE */}

      <div className="p-4 flex items-center justify-between">

        <p className="font-medium text-gray-800 text-sm">
          {title}
        </p>

        {/* subtle arrow indicator */}

        <span className="text-gray-400 group-hover:text-orange-500 transition">
          →
        </span>

      </div>
    </div>
  );
}