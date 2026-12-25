import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import PublicLayout from "./layouts/PublicLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import ProjectDetails from "./pages/ProjectDetails";
import Pricing from "./pages/Pricing";
import Offers from "./pages/Offers";
import Contact from "./pages/Contact";

import Dashboard from "./admin/Dashboard";
import AdminProjects from "./admin/Projects";
import Clients from "./admin/Clients";
import Testimonials from "./admin/Testimonials";
import AdminServices from "./admin/Services";
import AdminOffers from "./admin/Offers";
import Enquiries from "./admin/Enquiries";
import Settings from "./admin/Settings";

function NotFound() {
  return (
    <section className="section">
      <div className="container">
        <h1>404 — Page Not Found</h1>
        <p>This page doesn't exist.</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC WEBSITE */}
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="portfolio" element={<Portfolio />} />

          <Route
            path="portfolio/:slug"
            element={<ProjectDetails />}
          />

          <Route path="pricing" element={<Pricing />} />
          <Route path="offers" element={<Offers />} />
          <Route path="contact" element={<Contact />} />
        </Route>

        {/* ADMIN PANEL */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<AdminProjects />} />
          <Route path="clients" element={<Clients />} />

          <Route
            path="testimonials"
            element={<Testimonials />}
          />

          <Route path="services" element={<AdminServices />} />
          <Route path="offers" element={<AdminOffers />} />
          <Route path="enquiries" element={<Enquiries />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* UNKNOWN ROUTES */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}