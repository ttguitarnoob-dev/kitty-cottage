import KittyIcon from "@/components/icons";
import Image from "next/image";
import { Slackey } from "next/font/google";

const slackey = Slackey({
  subsets: ['latin'],
  weight: "400"
})

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center font-sans">
      <main className="flex min-h-screen w-full max-w-5xl flex-col items-center text-center justify-between backdrop-blur-xl bg-white/10 py-10 px-16  sm:items-start">
        <h1 className={`${slackey.className} relative inline-block text-6xl text-white`}>
          <span className="relative z-10 px-4 py-2">Kitty Cottage</span>

          <span
            className="absolute inset-0 z-0 bg-linear-to-r from-[#2E0066] to-[#FF3700]
               skew-x-[-8deg] -rotate-1 scale-x-105"
          />
        </h1>

      </main>
    </div>
  );
}
