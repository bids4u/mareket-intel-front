import { useRef, useEffect } from "react";

export default function FeaturedCarousel({ items, renderCard }) {
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  const scroll = () => {
    const container = containerRef.current;
    const scrollAmount = 500;

    if (!container) return;

    if (
      container.scrollLeft + container.clientWidth >=
      container.scrollWidth - 10
    ) {
      container.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      container.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    intervalRef.current = setInterval(scroll, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <div className="relative">

      <div
        ref={containerRef}
        className="flex gap-6 overflow-x-auto overflow-y-hidden no-scrollbar"
      >

        {items.map((item, i) => (
          <div key={i} className="min-w-[420px]">
            {renderCard(item)}
          </div>
        ))}

      </div>

    </div>
  );
}