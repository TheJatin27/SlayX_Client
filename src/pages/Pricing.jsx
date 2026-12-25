import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import PageHeader from "../components/PageHeader";

const plans = [
  {
    name: "Starter",
    price: "₹7,999",
    description: "For businesses starting their digital journey.",
    features: [
      "Up to 5 website pages",
      "Responsive design",
      "WhatsApp integration",
      "Contact form",
      "Basic SEO setup",
    ],
  },
  {
    name: "Growth",
    price: "₹14,999",
    description: "For businesses ready to build and grow.",
    featured: true,
    features: [
      "Professional website",
      "Content planning",
      "Social media creatives",
      "Basic enquiry support",
      "Monthly reporting",
    ],
  },
  {
    name: "Pro",
    price: "Custom Quote",
    description: "For businesses needing advanced solutions.",
    features: [
      "Custom website or application",
      "Advanced functionality",
      "Marketing management",
      "Automation options",
      "Custom business strategy",
    ],
  },
];

export default function Pricing() {
  return (
    <>
      <PageHeader
        label="INVEST IN GROWTH"
        title="Choose your next level."
        description="Flexible starting packages with custom solutions available."
      />

      <section className="section">
        <div className="container content-grid">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`card pricing-card ${
                plan.featured ? "featured-card" : ""
              }`}
            >
              {plan.featured && (
                <span className="plan-badge">POPULAR</span>
              )}

              <h3>{plan.name}</h3>
              <h2>{plan.price}</h2>
              <p>{plan.description}</p>

              <ul className="feature-list">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={16} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to="/contact" className="btn btn-primary">
                Get Started
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}