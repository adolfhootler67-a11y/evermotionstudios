"use client";

type MarqueeItem = {
  text: string;
  icon?: "pin" | "spark" | "dot";
};

const items: MarqueeItem[] = [
  { text: "evermotion studios", icon: "spark" },
  { text: "websites from $290", icon: "dot" },
  { text: "available worldwide", icon: "pin" },
  { text: "design & development", icon: "spark" },
  { text: "$49 / month management", icon: "dot" },
  { text: "responsive by default", icon: "pin" },
];

function Glyph({ kind }: { kind?: MarqueeItem["icon"] }) {
  if (kind === "pin")
    return (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z"
          stroke="#5b9dff"
          strokeWidth="1.6"
        />
        <circle cx="12" cy="10" r="2.4" fill="#5b9dff" />
      </svg>
    );
  if (kind === "dot")
    return <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />;
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2 L13.6 10.4 L22 12 L13.6 13.6 L12 22 L10.4 13.6 L2 12 L10.4 10.4 Z"
        fill="white"
      />
    </svg>
  );
}

export function Marquee() {
  // duplicate the list so the -50% translate creates a seamless loop
  const loop = [...items, ...items];

  return (
    <section
      aria-label="Studio highlights"
      className="marquee-paused relative overflow-hidden border-y border-hairline bg-ink-2 py-5"
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap will-change-transform">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center gap-10">
            <span className="font-display text-xl font-medium tracking-tight text-white md:text-2xl">
              {item.text}
            </span>
            <Glyph kind={item.icon} />
          </div>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-2 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-2 to-transparent" />
    </section>
  );
}
