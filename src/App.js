import React from "react";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import "./App.css";

function App() {
  const features = [
    {
      id: 1,
      title: "Fast Performance",
      description: "Optimized and lightning fast user experience."
    },
    {
      id: 2,
      title: "Responsive Design",
      description: "Looks perfect on mobile, tablet, and desktop."
    },
    {
      id: 3,
      title: "Modern UI",
      description: "Clean layout with proper spacing and hierarchy."
    }
  ];

  return (
    <div>
      <Hero />

      <section className="features-section">
        {features.map((feature) => (
          <FeatureCard
            key={feature.id}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </section>
    </div>
  );
}

export default App;