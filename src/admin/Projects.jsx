import AdminModule from "../components/AdminModule";
import EmptyState from "../components/EmptyState";

export default function Projects() {
  return (
    <AdminModule
      title="Projects"
      description="Manage your portfolio and case studies."
      actionLabel="Add Project"
      onAdd={() => alert("Project editor coming next.")}
    >
      <EmptyState
        title="No projects loaded"
        description="Manage portfolio projects from this section."
      />
    </AdminModule>
  );
}