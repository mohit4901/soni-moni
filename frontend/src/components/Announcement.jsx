const messages = [
  "FREE SHIPPING ON ALL ORDERS",
  "WE SHIP WORLD WIDE",
  "VISIT OUR SHOWROOM IN BAWANA, DELHI",
  "MONI SONI ROYAL COLLECTION",
];

const AnnouncementBar = () => {
  const repeated = [...messages, ...messages];

  return (
    <div className="w-full bg-[#6b1025] h-[32px] overflow-hidden flex items-center border-b border-[#8a1a34]">
      <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((msg, i) => (
          <span
            key={i}
            className="mx-8 text-[12px] font-semibold tracking-wider text-[#f9c2d1] flex items-center gap-3"
          >
            <span className="text-[#f48fb1]">•</span>
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
