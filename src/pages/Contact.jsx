import { useState } from "react";
import PageHeader from "../components/PageHeader";
import api from "../services/api";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setError("");
    setSuccess("");
    setLoading(true);

    try {
      await api.post("/enquiries", form);

      setSuccess(
        "Enquiry received! Thank you for reaching out."
      );

      setForm(initialForm);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader
        label="LET'S TALK"
        title="Ready to build something bold?"
        description="Tell us about your idea and let's explore what's possible."
      />

      <section className="section">
        <div className="container contact-grid">
          <div>
            <h2>Your next move starts here.</h2>

            <p>
              Need a website, marketing strategy,
              custom software or automation?
              We'd love to hear about it.
            </p>

            <div className="card">
              <h3>SLAYX</h3>
              <p>Digital Growth & Technology Agency</p>
              <p>Let's build. Let's grow. Let's SLAY.</p>
            </div>
          </div>

          <form className="card contact-form" onSubmit={handleSubmit}>
            <label htmlFor="name">Full Name *</label>
            <input
              id="name"
              name="name"
              placeholder="Your name"
              value={form.name}
              onChange={handleChange}
              required
              maxLength={100}
            />

            <label htmlFor="email">Email Address *</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              required
              maxLength={254}
            />

            <label htmlFor="phone">Phone Number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+91"
              value={form.phone}
              onChange={handleChange}
              maxLength={25}
            />

            <label htmlFor="service">Required Service *</label>
            <select
              id="service"
              name="service"
              value={form.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a service</option>
              <option>Web Development</option>
              <option>Digital Marketing</option>
              <option>Branding</option>
              <option>AI & Automation</option>
              <option>Custom Software</option>
              <option>Other</option>
            </select>

            <label htmlFor="budget">Estimated Budget</label>
            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
            >
              <option value="">Select budget</option>
              <option>Below ₹10,000</option>
              <option>₹10,000 – ₹25,000</option>
              <option>₹25,000 – ₹50,000</option>
              <option>₹50,000+</option>
              <option>Not decided</option>
            </select>

            <label htmlFor="message">Project Details *</label>
            <textarea
              id="message"
              name="message"
              rows="5"
              placeholder="Tell us about your project..."
              value={form.message}
              onChange={handleChange}
              required
              maxLength={2000}
            />

            {success && (
              <p className="success-message" role="status">
                {success}
              </p>
            )}

            {error && (
              <p className="error-message" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Enquiry"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}