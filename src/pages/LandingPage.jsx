import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import FeatureCard from '../components/FeatureCard';

function LandingPage() {
  return (
    <div>
      <Header />

      <section className="hero">
        <div className="container">
          <h1>HireHub</h1>
          <p className="hero-tagline">Find Your Dream Career</p>
          <Link to="/apply" className="btn btn-primary hero-cta">
            Apply Now
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Join Us?</h2>
          <div className="feature-cards-grid">
            <FeatureCard
              icon="🚀"
              title="Innovation"
              description="Work on cutting-edge projects that shape the future of technology."
            />
            <FeatureCard
              icon="📈"
              title="Growth"
              description="Continuous learning opportunities and clear career advancement paths."
            />
            <FeatureCard
              icon="🤝"
              title="Community"
              description="Join a diverse, inclusive team that values collaboration and creativity."
            />
            <FeatureCard
              icon="💡"
              title="Impact"
              description="Make a real difference with meaningful work that matters."
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
