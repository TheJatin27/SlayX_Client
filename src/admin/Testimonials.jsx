import AdminModule from "../components/AdminModule";
import EmptyState from "../components/EmptyState";

export default function Testimonials() {
  return (
    <AdminModule
      title="Testimonials"
      description="Manage client reviews and feedback."
      actionLabel="Add Review"
      onAdd={() => alert("Review editor coming next.")}
    >
      <EmptyState
        title="No testimonials loaded"
        description="Manage approved client reviews here."
      />
    </AdminModule>
  );
}