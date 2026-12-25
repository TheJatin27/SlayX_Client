import { Link } from "react-router-dom";
import {
  Code2,
  Megaphone,
  Palette,
  Bot,
  TrendingUp,
} from "lucide-react";

import PageHeader from "../components/PageHeader";

const services = [
  {
    title: "Web Development",
    icon: Code2,
    items: [
      "Business Websites",
      "E-commerce Websites",
      "Custom Web Applications",
      "Admin Dashboards",
    ],
  },
  {
    title: "Digital Marketing",
    icon: Megaphone,
    items: [
      "Social Media Management",
      "Meta Ads",
      "Lead Generation",
      "SEO Setup",
    ],
  },
  {
    title: "Branding & Creative",
    icon: Palette,
    items: [
      "Logo Design",
      "Brand Identity",
      "Social Media Creatives",
      "Marketing Graphics",
    ],
  },
  {
    title: "AI & Automation",
    icon: Bot,
    items: [
      "AI Chatbots",
      "WhatsApp Automation",
      "Workflow Automation",
      "AI Integration",
    ],
  },
  {
    title: "Growth Strategy",
    icon: TrendingUp,
    items: [
      "Digital Consulting",
      "Conversion Optimisation",
      "Business Automation",
      "Growth Planning",
    ],
  },
];

export default function Services() {
  return (
    <>
      <PageHeader
        label="OUR EXPERTISE"
        title="Everything you need to grow digitally."
        description="Technology and creative solutions under one roof."
      />

      <section className="section">
        <div className="container content-grid">
          {services.map(({ title, icon: Icon, items }) => (
            <article className="card" key={title}>
              <div className="icon-box">
                <Icon size={25} />
              </div>

              <h3>{title}</h3>

              <ul className="feature-list">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <Link to="/contact" className="text-link">
                Get a Quote
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}