"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

const HeroSwiper = dynamic(() => import("./HeroSwiper"), { ssr: false });

// First slide is plain HTML. Swiper loads after first interaction or a short delay.
export default function MainSlider() {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const go = () => setLive(true);
    const t = setTimeout(go, 3500);
    const evs = ["pointerdown", "touchstart", "keydown", "scroll"] as const;
    evs.forEach((e) => window.addEventListener(e, go, { once: true, passive: true }));
    return () => {
      clearTimeout(t);
      evs.forEach((e) => window.removeEventListener(e, go));
    };
  }, []);

  if (live) return <HeroSwiper />;
  return (
    <div className="w-full" style={{ "--swiper-navigation-color": "#131921" } as React.CSSProperties}>
      <div className="relative h-[300px] md:h-[450px] lg:h-[550px] w-full">
        <Image
          src="/images/mainsliderimg.png"
          alt="Slide 1"
          className="rounded-lg"
          fill
          priority
          style={{ objectFit: "cover" }}
        />
      </div>
    </div>
  );
}
