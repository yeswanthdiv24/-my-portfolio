import Navbar from "../components/Navbar";

export default function About() {
  return (
    <main className="min-h-screen bg-black text-white p-10">
      <Navbar />

      <h1 className="text-4xl font-bold mt-20">About Me</h1>

      <p className="mt-6 text-gray-400 max-w-xl">
        MSc Data Science student passionate about AI, Machine Learning, and building real-world applications.
      </p>
    </main>
  );
}