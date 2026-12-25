import { Link, useParams } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import EmptyState from "../components/EmptyState";

export default function ProjectDetails() {
  const { slug } = useParams();

  return (
    <>
      <PageHeader
        label="PROJECT DETAILS"
        title="Project information"
        description={`Requested project: ${slug}`}
      />

      <section className="section">
        <div className="container">
          <EmptyState
            title="Project not loaded yet."
            description="Dynamic project details will be connected in the Firebase phase."
          />

          <Link to="/portfolio" className="btn btn-outline">
            Back to Portfolio
          </Link>
        </div>
      </section>
    </>
  );
}