"use client";

import type { ReactNode } from "react";

import LiquidDrag from "./liquid-drag";

// Warna latar, warna judul, dan gambar khusus slider untuk tiap id karya.
const STYLE: Record<string, { background: string; color: string; image?: string; title?: string }> = {
  kalender: { background: "#c7cfee", color: "#171a2a" },
  karce: { background: "#f4d0b1", color: "#301c15" },
  persekat: { background: "#3a0d10", color: "#ffe9e6" },
  hasta: { background: "#fde7b8", color: "#5a2500", image: "/slide-hasta.webp", title: "8 Hasta" },
  bogasari: { background: "#b7dfe7", color: "#0d2630", image: "/slide-bogasari.webp" },
};

type Work = { id: string; iconLabel: string; image: string; imageAlt: string };

export function KaryaSlider({ works }: { works: Work[] }): ReactNode {
  const items = works.map((work) => {
    const style = STYLE[work.id];
    return {
      title: style?.title ?? work.iconLabel,
      image: style?.image ?? work.image,
      alt: work.imageAlt,
      background: style?.background ?? "#e8decc",
      color: style?.color ?? "#2a231c",
      imageScale: 1.18,
    };
  });

  return (
    <div className="overflow-hidden rounded-3xl" style={{ height: "500px" }}>
      <LiquidDrag
        items={items}
        initialIndex={0}
        duration={0.85}
        dragSensitivity={1}
        distortion={1}
        dispersion={1}
        shine={1}
        titleSize={1}
        imageSize={1}
        rotateImages={false}
        fontFamily="Helvetica Neue, Arial, sans-serif"
        fontWeight={500}
        maxDpr={2}
        draggable
        keyboard
        showArrows
        loop
      />
    </div>
  );
}
