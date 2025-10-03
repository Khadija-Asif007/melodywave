"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-center mb-8">Contact</h2>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <motion.div
          className="relative w-full h-64 rounded-lg overflow-hidden shadow-lg"
          initial={{ x: 40, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.9 }}
        >
          <Image src="/contact.jpg" alt="Headphones" fill className="object-cover" />
        </motion.div>

        <motion.form
          initial={{ scale: 0.98, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-6 rounded-xl shadow"
        >
          <label className="block mb-2 text-sm font-medium">Name</label>
          <input className="w-full px-3 py-2 mb-4 border rounded" />
          <label className="block mb-2 text-sm font-medium">Email</label>
          <input className="w-full px-3 py-2 mb-4 border rounded" />
          <label className="block mb-2 text-sm font-medium">Message</label>
          <textarea className="w-full px-3 py-2 mb-4 border rounded h-28" />
          <button className="px-5 py-2 bg-purple-600 text-white rounded hover:bg-purple-500">Send Message</button>
        </motion.form>
      </div>
    </main>
  );
}
