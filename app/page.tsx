"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      <Navbar />

      <section className="h-screen flex flex-col md:flex-row items-center justify-center gap-12 px-6">
        <div className="text-center md:text-left max-w-xl">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold"
          >
            Yeswanth
          </motion.h1>

          <p className="mt-4 text-gray-400">
            AI Developer • Data Science • ML Engineer
          </p>

          <Link href="/projects">
            <span className="inline-block mt-6 px-6 py-3 bg-white text-black rounded-full hover:scale-105 transition">
              View Projects
            </span>
          </Link>

          {/* Social */}
          <div className="mt-8 flex gap-6 text-sm text-gray-400 justify-center md:justify-start">
            <a href="https://wa.me/918072323219" target="_blank">WhatsApp</a>
            <a href="https://www.instagram.com/freak_rider24" target="_blank">Instagram</a>
            <a href="https://github.com/yeswanthdiv24" target="_blank">GitHub</a>
          </div>
        </div>

        <img
          src="/profile.png"
          className="w-[260px] h-[260px] rounded-full object-cover border border-zinc-700"
        />
      </section>
    </main>
  );
}