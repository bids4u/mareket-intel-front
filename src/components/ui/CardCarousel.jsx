import { useRef, useEffect } from "react";

export default function CardCarousel({ title, items, renderCard, onViewAll }) {
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  const scroll = (direction = "right") => {
    const container = containerRef.current;
    const scrollAmount = 260;

    if (!container) return;

    container.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  // AUTO SCROLL
  useEffect(() => {
    const container = containerRef.current;

    intervalRef.current = setInterval(() => {
      if (!container) return;

      if (
        container.scrollLeft + container.clientWidth >=
        container.scrollWidth - 5
      ) {
        container.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        scroll("right");
      }
    }, 3500);

    return () => clearInterval(intervalRef.current);
  }, []);

  // Pause on hover
  const stopAutoScroll = () => clearInterval(intervalRef.current);

  const startAutoScroll = () => {
    intervalRef.current = setInterval(() => scroll("right"), 3500);
  };

  return (
    <section className="space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scroll("left")}
            className="bg-white border rounded px-3 py-1 hover:bg-gray-100"
          >
            ◀
          </button>

          <button
            onClick={() => scroll("right")}
            className="bg-white border rounded px-3 py-1 hover:bg-gray-100"
          >
            ▶
          </button>

          {onViewAll && (
            <button
              onClick={onViewAll}
              className="text-orange-500 text-sm hover:underline"
            >
              View All →
            </button>
          )}
        </div>
      </div>

      {/* CAROUSEL */}
      <div
        ref={containerRef}
        onMouseEnter={stopAutoScroll}
        onMouseLeave={startAutoScroll}
        className="flex gap-4 overflow-x-auto overflow-y-hidden no-scrollbar pb-2"
      >
        {items.map((item) => (
          <div key={item.name} className="min-w-[240px]">
            {renderCard(item)}
          </div>
        ))}
      </div>
    </section>
  );
}
