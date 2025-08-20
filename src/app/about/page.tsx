"use client";
import Image from "next/image";
import Navbar from "../../components/Navbar";

export default function About() {
  return (
    <div className="relative min-h-screen">
      {/* Background */}
      <Image
        src="/images/1.jpg"
        alt="Background"
        fill
        priority
        className="object-cover -z-20 brightness-75"
      />
      <div className="absolute inset-0 bg-black/30 -z-10"></div>

      <Navbar />

      <section className="relative z-10 px-8 py-16 max-w-6xl mx-auto text-white space-y-16">
        {/* Intro */}
        <div className="text-center">
          <h1 className="text-5xl font-bold text-blue-400 mb-4">
            Tayyaba Hassan
          </h1>
          <p className="text-lg text-gray-200 mb-4">
            Aspiring Data Scientist & Web Designer
          </p>
        </div>

        {/* Professional Summary */}
        <div className="bg-white/10 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-blue-400 mb-4">
            Professional Summary
          </h2>
          <p className="text-gray-200 leading-relaxed">
            Creative and analytical Data Science undergraduate with a strong
            foundation in Python, C++, SQL, HTML/CSS, and UI/UX design.
            Passionate about solving real-world problems through data-driven
            solutions and intuitive user interfaces. Skilled in data analysis,
            database systems, data visualization, and frontend development, with
            hands-on experience building projects ranging from prediction models
            to interactive websites.
          </p>
        </div>

        {/* Education & Skills */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white/10 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-blue-400 mb-4">Education</h2>
            <p className="text-gray-200">
              B.Sc in Data Science, University of the Punjab (PUCIT), Lahore
              <br />
              Expected Graduation: 2027 | Currently in 5th Semester
            </p>
          </div>

          <div className="bg-white/10 p-6 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-blue-400 mb-4">
              Technical Skills
            </h2>
            <ul className="text-gray-200 space-y-2 list-disc list-inside">
              <li>Python, C++, SQL</li>
              <li>HTML, CSS, Next.js, Markdown</li>
              <li>Scikit-learn, Pandas, NumPy, Matplotlib</li>
              <li>Data Visualization & Database Management, Data Analysis</li>
              <li>UI/UX Design, Streamlit, Figma, MS Excel, PowerBI</li>
            </ul>
          </div>
        </div>

        {/* Experience & Projects */}
        <div className="bg-white/10 p-6 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-blue-400 mb-4">Experience</h2>
          <ul className="text-gray-200 list-disc list-inside space-y-2">
            <li>AI-based Web Development Internship at Nexium</li>
            <li>Data Analysis Internship at Elevvo Pathways</li>
          </ul>

          <h2 className="text-2xl font-bold text-blue-400 mt-6 mb-4">
            Highlighted Projects
          </h2>
          <ul className="text-gray-200 list-disc list-inside space-y-2">
            <li>Excel Dashboard Development – Interactive charts & KPIs</li>
            <li>Mental Health Prediction App – Random Forest model with Streamlit</li>
            <li>Blog Summariser – AI-powered web app deployed on Vercel</li>
            <li>Portfolio Website – Responsive HTML & CSS design</li>
            <li>Quote Generator Web App – Next.js app with Tailwind & ShadCN UI</li>
            <li>Data Cleaning & Visualization – Brazilian e-commerce dataset using Python & Pandas</li>
            <li>Travel Buddy App – Designed a 7-page interactive UI in Figma</li>
            <li>Medical Laboratory Dashboard – Built a fully interactive PowerBI dashboard</li>
          </ul>
        </div>

        {/* Explore More Section */}
        <div className="bg-white/10 p-6 rounded-xl shadow-lg text-center mt-8">
          <h2 className="text-2xl font-bold text-blue-400 mb-4">
            Explore More
          </h2>
          <p className="text-gray-200 mb-4">
            You can explore more of my projects, skills, and contributions on GitHub and LinkedIn.
          </p>
          <div className="flex justify-center space-x-6">
            <a
              href="https://github.com/TayyabaHassan"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/tayyaba-hassan-473bb12b5/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
