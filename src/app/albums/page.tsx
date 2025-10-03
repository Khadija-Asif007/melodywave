"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Albums() {
  const albums = [
    { title: "Ocean Dreams", artist: "L. Rivera", img: "/album1.jpg" },
    { title: "Midnight Talks", artist: "Studio M", img: "/album2.jpg" },
    { title: "Sunrise Beats", artist: "A. Noor", img: "/album3.jpg" },
    { title: "Ambient Trails", artist: "Collective", img: "/album4.jpg" },
  ];

  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-8">Albums & Tracks</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {albums.map((a, i) => (
          <motion.article
            key={i}
            className="bg-white rounded-xl overflow-hidden shadow-lg cursor-pointer"
            whileHover={{ scale: 1.04, rotate: 1.5 }}
            transition={{ type: "spring", stiffness: 220 }}
          >
            <div className="relative w-full h-56">
              <Image src={a.img} alt={a.title} fill className="object-cover" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{a.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{a.artist}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </main>
  );
}
