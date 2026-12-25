import PageHeader from "../components/PageHeader";

export default function About() {
  return (
    <>
      <PageHeader
        label="WHO WE ARE"
        title="Built for businesses that think bigger."
        description="SLAYX combines technology, creativity and digital strategy."
      />

      <section className="section">
        <div className="container content-grid">
          <article className="card">
            <h3>Our Mission</h3>
            <p>
              Make technology and digital growth accessible
              to ambitious businesses.
            </p>
          </article>

          <article className="card">
            <h3>Our Vision</h3>
            <p>
              Build a trusted digital growth and technology
              company that helps businesses move forward.
            </p>
          </article>

          <article className="card">
            <h3>Why SLAYX?</h3>
            <p>
              SLAY represents confidence and standing out.
              X represents innovation and transformation.
            </p>
          </article>
        </div>
      </section>
    </>
  );
}