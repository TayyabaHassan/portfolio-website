"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "../../components/Navbar";

export default function Contact() {
  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <Image
        src="/images/w.jpg"
        alt="Background"
        fill
        priority
        className="object-cover -z-20 brightness-75"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 -z-10"></div>

      <Navbar />

      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 text-white">
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-8 text-blue-400"
        >
          Contact Me
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center mb-12 max-w-xl text-gray-200 text-lg"
        >
          Feel free to reach out! You can contact me via email or connect with me on
          LinkedIn, GitHub, and Facebook.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8"
        >
          {/* Email */}
          <a
            href="mailto:tayyabahassan710@gmail.com"
            className="border-2 border-blue-400 p-6 rounded-xl hover:-translate-y-3 hover:shadow-xl transform transition-all duration-300 flex flex-col items-center justify-center text-center"
          >
            <i className="bx bx-envelope text-4xl mb-4"></i>
            <span>Email</span>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/tayyaba-hassan-473bb12b5/"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-blue-400 p-6 rounded-xl hover:-translate-y-3 hover:shadow-xl transform transition-all duration-300 flex flex-col items-center justify-center text-center"
          >
            <i className="bx bxl-linkedin text-4xl mb-4"></i>
            <span>LinkedIn</span>
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/profile.php?id=61556886400130"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-blue-400 p-6 rounded-xl hover:-translate-y-3 hover:shadow-xl transform transition-all duration-300 flex flex-col items-center justify-center text-center"
          >
            <i className="bx bxl-facebook text-4xl mb-4"></i>
            <span>Facebook</span>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/TayyabaHassan"
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-blue-400 p-6 rounded-xl hover:-translate-y-3 hover:shadow-xl transform transition-all duration-300 flex flex-col items-center justify-center text-center"
          >
            <i className="bx bxl-github text-4xl mb-4"></i>
            <span>GitHub</span>
          </a>

    
        </motion.div>
      </section>
    </div>
  );
}
