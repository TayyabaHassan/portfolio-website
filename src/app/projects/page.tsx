"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "Blog Summariser",
    description: "AI-powered app that scrapes blog text, generates summaries, and translates them.",
    img: "/images/p1.jpeg",
    link: "https://blog-summarizer-beryl.vercel.app/",
  },
  {
    title: "Quote Generator Web App",
    description:
      "Responsive Next.js web app that generates quotes based on a given topic. Built with Tailwind CSS, ShadCN UI, and deployed to Vercel.",
    img: "/images/p4.png",
    link: "https://nexium-assignment-1-ochre.vercel.app/",
  },
  {
    title: "E-commerce Sales Dashboard",
    description: "Excel & Power BI dashboard analyzing sales trends, revenue growth, and KPIs.",
    img: "/images/p2.png",
    link: "https://github.com/TayyabaHassan/superstore-sales-dasboard-",
  },
  {
    title: "Brazilian E-commerce Analysis",
    description: "Python & Pandas project for cleaning, merging, and visualizing large datasets.",
    img: "/images/p3.png",
    link: "https://github.com/yourusername/brazil_ecommerce",
  },
  {
    title: "Portfolio Website",
    description:
      "Personal portfolio site built with HTML & CSS, showcasing key projects, skills, and certifications in a clean, responsive UI.",
    img: "/images/p5.png",
    link: "https://github.com/TayyabaHassan/portoflio",
  },
  {
    title: "Medical Laboratory Dashboard",
    description:
      "Interactive data visualization dashboard using powerbi featuring graphs and visuals to represent lab performance and statistics.",
    img: "/images/pbi.png",
    link: "https://github.com/TayyabaHassan/Labortory_Dashboard/tree/main",
  },
];

export default function Projects() {
  return (
    <div className="relative min-h-screen">
      {/* Background Image */}
      <Image
        src="/images/w.jpg"
        alt="Background"
        fill
        priority
        className="object-cover -z-10 brightness-75"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/30 -z-10"></div>

      <section className="relative z-10 px-8 py-16">
        <h1 className="text-4xl font-bold text-center mb-12 text-white">
          My Projects
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 justify-items-center">
          {projects.map((project, index) => (
            <motion.a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="max-w-sm bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden border-2 border-white hover:-translate-y-4 hover:shadow-xl transform transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Image
                src={project.img}
                alt={project.title}
                width={400}
                height={250}
                className="object-cover w-full h-40"
              />
              <div className="p-4">
                <h2 className="text-xl font-semibold mb-2">{project.title}</h2>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {project.description}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>
    </div>
  );
}
