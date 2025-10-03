import React from "react";
import "../styles/About.css";

const About = () => {
  const boxes = [
    { title: "Clean & Efficient Coding", colorClass: "about-box", icon: "💻" },
    { title: "Team Player", colorClass: "about-box", icon: "🤝" },
    { title: "Goal Oriented", colorClass: "about-box", icon: "🎯" },
    { title: "Strong Communication", colorClass: "about-box", icon: "🗣️" },
  ];

  return (
    <section id="about" className="about">
      <div className="about-heading">
        <h2>About Me</h2>
        <p>
          Passionate developer with a love for clean code and innovative
          solutions
        </p>
      </div>

      <div className="about-content">
        {/* Left Side - Strengths */}
        <div className="about-text">
          <h3>My Strengths</h3>
          <p>
            💻 <span>Strong Programming Skills in C++</span> — with a solid
            foundation in algorithms and data structures.
          </p>
          <p>
            🧩 <span>Strong DSA (Data Structures & Algorithms)</span> — solving
            problems efficiently and writing optimized solutions.
          </p>
          <p>
            🌐 <span>Full Stack Development Skills (Fresher)</span> — capable
            of building responsive UIs and scalable backend APIs.
          </p>
          <p>
            🚀 Eager to learn, collaborate, and contribute to building impactful
            software solutions.
          </p>
        </div>

        {/* Right Side - Stylish Boxes */}
        <div className="about-boxes">
          {boxes.map((box, index) => (
            <div key={index} className={box.colorClass}>
              <div className="icon">{box.icon}</div>
              <h4>{box.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
