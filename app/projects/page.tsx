import Navbar from "../components/Navbar";

export default function Projects() {
  const projects = [
    {
      title: "Deepfake Detection",
      desc: "Detect fake videos using deep learning CNN models.",
    },
    {
      title: "Sentiment Analysis",
      desc: "NLP model for analyzing text sentiment.",
    },
    {
      title: "AI Chatbot",
      desc: "Conversational chatbot using NLP & transformers.",
    },
    {
      title: "Stock Price Prediction",
      desc: "LSTM model for predicting stock trends.",
    },
    {
      title: "Image Classification",
      desc: "CNN-based classifier for object detection.",
    },
  ];

  return (
    <main className="min-h-screen bg-black text-white p-10">
      <Navbar />

      <h1 className="text-4xl font-bold mt-20">Projects</h1>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <div
            key={i}
            className="p-6 bg-zinc-900 rounded-xl hover:scale-105 transition"
          >
            <h2 className="text-xl font-semibold">{p.title}</h2>
            <p className="text-gray-400 mt-2">{p.desc}</p>
          </div>
        ))}
      </div>
    </main>
  );
}