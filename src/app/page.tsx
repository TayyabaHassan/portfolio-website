"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-center text-white"
    >
      {/* Background Image */}
      <Image
        src="/images/w.jpg" // <-- correct path// <-- your background image in public/
        alt="Background"
        fill
        priority
        className="object-cover -z-10 brightness-75"
      />

      {/* Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="px-6 max-w-2xl"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Hi, I’m <span className="text-blue-400">Tayyaba Hassan</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-6">
“Hi, I’m Tayyaba Hassan. I’m passionate about building intelligent solutions—whether it’s creating interactive web apps, working with AI, or analyzing data to drive insights. I love turning ideas into reality with technology.        </p>
        <a
          href="/projects"
className="inline-block px-6 py-3 border-2 border-blue-400 text-white rounded-lg shadow-lg hover:bg-blue-400 hover:text-white transition"
        >
          View My Projects
        </a>
      </motion.div>
    </section>
  );
}
