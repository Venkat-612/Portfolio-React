import React from "react";
import { Code, Database, Cpu, Globe, Terminal, Brain } from "lucide-react";
import "../styles/Skills.css";

function Skills() {
  const skills = [
    {
      name: "C++ (Competitive Programming)",
      icon: <Terminal className="icon" />,
      color: "from-blue-400 to-cyan-300",
      desc: "Strong problem-solving and data structure skills with C++.",
    },
    {
      name: "React, HTML & CSS",
      icon: <Globe className="icon" />,
      color: "from-pink-400 to-purple-300",
      desc: "Building interactive, responsive, and modern web UIs.",
    },
    {
      name: "MySQL & MongoDB",
      icon: <Database className="icon" />,
      color: "from-green-400 to-emerald-300",
      desc: "Experience with relational and NoSQL databases.",
    },
    {
      name: "Node.js & Express.js",
      icon: <Cpu className="icon" />,
      color: "from-yellow-400 to-orange-300",
      desc: "Developing scalable backend APIs and real-time apps.",
    },
    {
      name: "VS Code & GitHub",
      icon: <Code className="icon" />,
      color: "from-purple-400 to-indigo-300",
      desc: "Proficient with development tools, version control, and collaboration.",
    },
    {
      name: "Agentic AI Basics",
      icon: <Brain className="icon" />,
      color: "from-cyan-400 to-blue-300",
      desc: "Exploring AI agents, automation workflows, and LLM-based solutions.",
    },
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        {/* Heading */}
        <div className="skills-heading">
          <h2>Skills & Expertise</h2>
          <p>
            Tools, technologies, and frameworks I use to build, solve, and innovate.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`skill-card bg-gradient-to-br ${skill.color}`}
            >
              <div className="flex flex-col items-center text-center">
                {skill.icon}
                <h3>{skill.name}</h3>
                <p>{skill.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
