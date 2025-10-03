"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-center mb-8">About MelodyWave</h2>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          <h3 className="text-2xl font-semibold mb-3">We love sound</h3>
          <p className="text-gray-700 mb-4">
            MelodyWave is a small collective of producers, hosts, and sound designers.
            We build experiences — from short ambient pieces to long-form interviews — that listeners can feel.
          </p>
          <p className="text-gray-700">
            Our goal is to create a space where music and story intersect. We feature independent artists and deep-dive conversations.
          </p>
        </motion.div>

        <motion.div
          className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg"
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Image src="/about.jpg" alt="Studio" fill className="object-cover" />
        </motion.div>
      </div>
    </main>
  );
}
