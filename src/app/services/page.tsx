"use client";
import Navbar from "../../components/Navbar";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    title: "Web Development",
    description:
      "Building responsive, interactive, and clean websites using HTML, CSS, JavaScript, and modern frameworks like Next.js.",
  },
  {
    title: "Data Analysis",
    description:
      "Performing data cleaning, visualization, and analysis using Python, Pandas, Matplotlib, and Excel and Powerbi dashboards.",
  },
  {
    title: "Database Management",
    description:
      "Designing and querying databases using SQL, SQLite, and managing data efficiently for applications.",
  },
  {
    title: "UI/UX Design",
    description:
      "Designing intuitive user interfaces and seamless user experiences with tools like Figma and Photoshop.",
  },
  {
    title: "Machine Learning",
    description:
      "Developing predictive models using Python, Scikit-learn, and Streamlit for interactive AI-powered applications.",
  },
  {
    title: "AI Web Apps",
    description:
      "Creating AI-powered web applications integrating Python backend, Next.js frontend, and cloud databases.",
  },
];

export default function Services() {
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
      <div className="absolute inset-0 bg-black/30 -z-10"></div>

      {/* Navbar */}
      <Navbar />

      <section className="relative z-10 px-8 py-16 max-w-6xl mx-auto text-white">
        <h1 className="text-5xl font-bold text-center text-blue-400 mb-12">
          My Services
        </h1>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white/10 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <h2 className="text-2xl font-bold text-blue-400 mb-4">
                {service.title}
              </h2>
              <p className="text-gray-200">{service.description}</p>
            </div>
          ))}
        </div>

        {/* Button to Contact Page */}
        <div className="text-center mt-12">
          <Link href="/contact">
            <button className="px-6 py-3 border border-blue-400 text-blue-400 rounded-lg hover:bg-blue-400 hover:text-white transition duration-300">
              Contact Me
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
