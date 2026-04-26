"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="bg-gradient-to-b from-black via-zinc-900 to-black text-white min-h-screen">
      
      <Navbar />

      <section className="min-h-screen flex flex-col md:flex-row items-center justify-center px-6 gap-12">

        {/* LEFT */}
        <div className="max-w-xl text-center md:text-left">

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold leading-tight"
          >
            Hi, I’m <span className="text-white">Yeswanth</span>
          </motion.h1>

          <p className="mt-4 text-gray-400 text-lg">
            AI Developer specializing in Machine Learning, Deep Learning, and real-world applications.
          </p>

          <p className="mt-3 text-gray-500">
            MSc Data Science student passionate about building intelligent systems.
          </p>

          {/* BUTTON */}
          <div className="mt-6 flex justify-center md:justify-start">

            <Link href="/projects">
              <span className="px-6 py-3 bg-white text-black rounded-full hover:scale-105 transition cursor-pointer">
                View Projects
              </span>
            </Link>

          </div>

          {/* SOCIAL */}
          <div className="mt-6 flex gap-6 text-gray-400 text-sm justify-center md:justify-start">
            <a href="https://wa.me/918072323219" target="_blank">WhatsApp</a>
            <a href="https://www.instagram.com/freak_rider24" target="_blank">Instagram</a>
            <a href="https://github.com/yeswanthdiv24" target="_blank">GitHub</a>
          </div>

        </div>

        {/* RIGHT IMAGE */}
        <img
          src="/profile.png"
          alt="Yeswanth"
          className="w-[260px] h-[260px] rounded-full object-cover border border-zinc-700"
        />

      </section>

    </main>
  );
}