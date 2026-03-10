export default function FeaturedCard({
  image,
  title,
  description,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className="relative h-64 rounded-xl overflow-hidden cursor-pointer group shadow-lg"
    >

      <img
        src={image}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition"
      />

      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>

      <div className="relative z-10 p-6 text-white flex flex-col justify-end h-full">

        <h3 className="text-xl font-semibold mb-1">
          {title}
        </h3>

        <p className="text-sm text-gray-200">
          {description}
        </p>

      </div>

    </div>
  );
}