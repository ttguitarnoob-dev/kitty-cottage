"use client";

import { JSX, useEffect, useState } from "react";
import KittyIcon from "./icons";

type IconInstance = {
  id: string;
  top: number;
  left: number;
  size: number;
  rotation: number;
  opacity: number;
  duration: number;
  color: string;
};

const SPAWN_INTERVAL = 400;

const random = (min: number, max: number): number =>
  Math.random() * (max - min) + min;

// Bias toward smaller sizes
const biasedSize = (): number => Math.pow(Math.random(), 2) * 40 + 10;

// Generate neon-like colors using HSL
const randomNeonColor = (): string => {
  const hue = Math.random() * 360;
  const saturation = 90 + Math.random() * 10; // 90–100%
  const lightness = 55 + Math.random() * 10;  // 55–65%
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
};

export default function AnimatedBackground(): JSX.Element {
  const [icons, setIcons] = useState<IconInstance[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const id = crypto.randomUUID();
      const duration = random(2.5, 4);

      const newIcon: IconInstance = {
        id,
        top: random(0, 100),
        left: random(0, 100),
        size: biasedSize(),
        rotation: random(0, 360),
        opacity: random(0.25, 0.7),
        duration,
        color: randomNeonColor(),
      };

      setIcons((prev) => [...prev, newIcon]);

      setTimeout(() => {
        setIcons((prev) => prev.filter((i) => i.id !== id));
      }, duration * 1000);
    }, SPAWN_INTERVAL);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-black">
      {icons.map((icon) => (
        <div
          key={icon.id}
          className="absolute pointer-events-none will-change-transform"
          style={{
            top: `${icon.top}%`,
            left: `${icon.left}%`,
            opacity: icon.opacity,
            transform: `rotate(${icon.rotation}deg)`,
            animation: `fadeInOut ${icon.duration}s ease-in-out forwards`,
            filter: `drop-shadow(0 0 6px ${icon.color}) drop-shadow(0 0 12px ${icon.color})`,
          }}
        >
          <KittyIcon size={icon.size} color={icon.color} />
        </div>
      ))}

      <style jsx global>{`
        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: scale(0.8);
          }
          20% {
            opacity: 1;
            transform: scale(1);
          }
          80% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: scale(0.8);
          }
        }
      `}</style>
    </div>
  );
}