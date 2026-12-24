const messages = [
  "FREE SHIPPING ON ALL ORDERS",
  "WE SHIP WORLD WIDE",
  "VISIT OUR SHOWROOM IN BAWANA, DELHI",
  "MONI SONI ROYAL COLLECTION",
];

const AnnouncementBar = () => {
  const repeated = [...messages, ...messages];

  return (
    <div className="w-full bg-[#fff1f1] h-[30px] overflow-hidden flex items-center border-b border-[#f7d8d8]">
      <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused]">
        {repeated.map((msg, i) => (
          <span
            key={i}
            className="mx-8 text-[12px] font-semibold tracking-wider text-[#883b37] flex items-center gap-3"
          >
            <span className="text-[#b64400]">•</span>
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
