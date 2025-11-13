import React, { useEffect, useState } from "react";
import "./Services.css";

export default function Services() {
  const services = [
    { title: "Web Development", desc: "Modern, responsive, and scalable websites built for performance." },
    { title: "Mobile App Development", desc: "Cross-platform apps with stunning design and speed." },
    { title: "Cloud Solutions", desc: "Optimize infrastructure and data management using cloud platforms." },
    { title: "UI/UX Design", desc: "Clean and user-centered design for seamless experiences." },
    { title: "IT Consulting", desc: "Helping businesses adopt technology that drives results." },
    { title: "Digital Marketing", desc: "Effective strategies to grow your brand online." }
  ];

  const [loaded, setLoaded] = useState(false);

  // Trigger animation after component mounts
  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div className="services-page">
      <section className="intro">
        <h1>Our Services</h1>
        <p>Delivering quality solutions for your business growth.</p>
      </section>

      <div className="services-grid">
        {services.map((service, index) => (
          <div
            key={index}
            className={`service-card ${loaded ? (index % 2 === 0 ? "slide-down" : "slide-up") : ""}`}
          >
            <h2>{service.title}</h2>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}













































































































// import React from "react";
// import "./Pages.css";
// import "./Services.css"

// export default function Services() {
//   return (
//     <div className="services-page">
//       <section className="fade-in"><h1>Our Services</h1><p>Delivering quality solutions for your business growth.</p></section>
//       <section className="fade-in"><h2>Web Development</h2><p>Modern, responsive, and scalable websites built for performance.</p></section>
//       <section className="fade-in"><h2>Mobile App Development</h2><p>Cross-platform apps with stunning design and speed.</p></section>
//       <section className="fade-in"><h2>Cloud Solutions</h2><p>Optimize infrastructure and data management using cloud platforms.</p></section>
//       <section className="fade-in"><h2>UI/UX Design</h2><p>Clean and user-centered design for seamless experiences.</p></section>
//       <section className="fade-in"><h2>IT Consulting</h2><p>Helping businesses adopt technology that drives results.</p></section>
//     </div>
//   );
// }