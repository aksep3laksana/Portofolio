"use client";

import { useEffect, useState, type ReactNode } from "react";

// Ubah, tambah, atau hapus sapaan di sini.
const GREETINGS = [
  "Halo",
  "Sugeng rawuh",
  "Wilujeng sumping",
  "Hello",
  "こんにちは",
  "안녕하세요",
  "你好",
  "مرحبا",
  "Bonjour",
  "Hola",
  "Selamat datang",
];

export function WelcomeScreen(): ReactNode {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);
  const leaving = step >= GREETINGS.length;

  useEffect(() => {
    const first = step === 0;
    const last = step === GREETINGS.length - 1;
    // Lama tampil tiap sapaan, dalam milidetik.
    const delay = leaving || first || last ? 700 : 220;
    const timer = setTimeout(() => {
      if (leaving) setVisible(false);
      else setStep(step + 1);
    }, delay);
    return () => clearTimeout(timer);
  }, [step, leaving]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`bg-background text-foreground fixed inset-0 z-100 flex items-center justify-center text-4xl font-medium tracking-tight transition-transform duration-700 ease-in-out motion-reduce:hidden sm:text-6xl ${leaving ? "-translate-y-full" : ""}`}
    >
      {GREETINGS[Math.min(step, GREETINGS.length - 1)]}
    </div>
  );
}
