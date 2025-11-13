import React, { useState, useEffect } from "react";
import "./Home.css";

export default function Home() {
  const [loading, setLoading] = useState(true);

  // simulate loading time
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loader"></div>
        <h2>Loading Stackly...</h2>
      </div>
    );
  }

  return (
    <div className="home-page">
      <section className="hero fade-in">
        <h1>Welcome to Stackly</h1>
        <p>Empowering businesses with smart IT solutions.</p>
      </section>

      <div className="card-container">
        <div className="card mission fade-in">
          <h2>Our Mission</h2>
          <p>Deliver top-quality web and software solutions globally.</p>
        </div>

        <div className="card choose-us fade-in">
          <h2>Why Choose Us</h2>
          <p>Expert developers, reliable support, innovative approach.</p>
        </div>

        <div className="card expertise fade-in">
          <h2>Our Expertise</h2>
          <p>Full-stack development, cloud, and DevOps services.</p>
        </div>

        <div className="card success fade-in">
          <h2>Client Success</h2>
          <p>Helping 100+ companies scale with digital transformation.</p>
        </div>

        <div className="card join fade-in">
          <h2>Join Stackly</h2>
          <p>We’re hiring creative minds to shape the future of tech.</p>
        </div>

        <div className="card vision fade-in">
          <h2>Our Vision</h2>
          <p>To be a global leader in digital innovation and excellence.</p>
        </div>
      </div>
    </div>
  );
}