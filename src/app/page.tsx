"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden px-6">
      {/* background hero image with dim overlay */}
      <div className="absolute inset-0 -z-10">
        <Image src="/hero.jpg" alt="Waves" fill className="object-cover" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* floating sound-wave shapes */}
      <motion.div
        className="absolute left-8 top-24 w-40 h-20 rounded-full bg-gradient-to-r from-purple-300 to-pink-300 opacity-40 blur-xl float-y"
        animate={{ rotate: [0, 6, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="absolute right-12 bottom-24 w-56 h-28 rounded-full bg-gradient-to-r from-indigo-300 to-cyan-300 opacity-30 blur-2xl float-y"
        animate={{ rotate: [0, -6, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      />

      {/* content */}
      <div className="z-10 max-w-3xl">
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          MelodyWave — music & podcasts that move you
        </motion.h1>

        <motion.p
          className="text-lg text-white/90 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Discover fresh tracks, deep interviews, and curated playlists — all in one place.
        </motion.p>

        <div className="flex justify-center gap-4">
          <a className="px-5 py-3 rounded-md bg-white text-gray-900 font-semibold shadow hover:scale-105 transition" href="/albums">Explore Albums</a>
          <a className="px-5 py-3 rounded-md border border-white/30 text-white hover:bg-white/10 transition" href="/about">Learn More</a>
        </div>
      </div>
    </section>
  );
}
