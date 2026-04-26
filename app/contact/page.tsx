"use client";

import Navbar from "../components/Navbar";

export default function Contact() {
  return (
    <main className="bg-gradient-to-b from-black via-zinc-900 to-black text-white min-h-screen">
      
      <Navbar />

      <section className="max-w-xl mx-auto px-6 pt-32 pb-20">

        <h1 className="text-4xl md:text-5xl font-bold text-center">
          Contact Me
        </h1>

        <p className="text-gray-400 text-center mt-3">
          Let’s connect and build something amazing 🚀
        </p>

        <form
          action="https://formsubmit.co/yeswanthdiv@gmail.com"
          method="POST"
          className="mt-10 flex flex-col gap-5"
        >
          {/* Redirect after submit */}
          <input
            type="hidden"
            name="_next"
            value="http://localhost:3000/contact"
          />

          {/* Disable captcha */}
          <input type="hidden" name="_captcha" value="false" />

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg focus:outline-none focus:border-white transition"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg focus:outline-none focus:border-white transition"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows={4}
            className="p-3 bg-zinc-900 border border-zinc-700 rounded-lg focus:outline-none focus:border-white transition"
            required
          />

          <button
            type="submit"
            className="bg-white text-black py-3 rounded-lg hover:scale-105 transition font-medium"
          >
            Send Message
          </button>
        </form>

      </section>
    </main>
  );
}