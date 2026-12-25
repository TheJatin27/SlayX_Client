import PageHeader from "../components/PageHeader";
import EmptyState from "../components/EmptyState";

export default function Offers() {
  return (
    <>
      <PageHeader
        label="SLAYX SPECIALS"
        title="Good things come with perks."
        description="Explore our latest promotions and special offers."
      />

      <section className="section">
        <div className="container">
          <EmptyState
            title="No active offers right now."
            description="Check back soon for upcoming promotions."
          />
        </div>
      </section>
    </>
  );
}