import PageHeader from "../components/PageHeader";
import EmptyState from "../components/EmptyState";

export default function Portfolio() {
  return (
    <>
      <PageHeader
        label="SELECTED WORK"
        title="Ideas turned into digital experiences."
        description="Explore our development, design and digital growth projects."
      />

      <section className="section">
        <div className="container">
          <EmptyState
            title="Something bold is loading."
            description="Our portfolio projects will appear here soon."
          />
        </div>
      </section>
    </>
  );
}