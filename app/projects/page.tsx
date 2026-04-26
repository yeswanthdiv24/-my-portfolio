"use client";

import Navbar from "../components/Navbar";
import { motion } from "framer-motion";

const projects = [
  {
    title: "Deepfake Detection",
    desc: "Detect fake videos using deep learning.",
    icon: "🧠",
  },
  {
    title: "AI Chatbot",
    desc: "Conversational chatbot using NLP.",
    icon: "🤖",
  },
  {
    title: "Sentiment Analysis",
    desc: "Analyze text sentiment using NLP.",
    icon: "📊",
  },
];

export default function Projects() {
  return (
    <main className="bg-black text-white min-h-screen p-10">
      <Navbar />

      <h1 className="text-4xl font-bold mt-20">Projects</h1>

      <div className="grid md:grid-cols-3 gap-8 mt-10">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="relative p-6 rounded-xl border border-zinc-700 bg-gradient-to-br from-zinc-900 to-zinc-800 overflow-hidden"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 bg-purple-500 opacity-0 hover:opacity-10 transition"></div>

            <div className="text-4xl mb-4">{p.icon}</div>

            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="text-gray-400 mt-2">{p.desc}</p>
          </motion.div>
        ))}

      </div>
    </main>
  );
}