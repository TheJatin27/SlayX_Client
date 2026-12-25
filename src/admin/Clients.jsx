import AdminModule from "../components/AdminModule";
import EmptyState from "../components/EmptyState";

export default function Clients() {
  return (
    <AdminModule
      title="Clients"
      description="Manage your business relationships."
      actionLabel="Add Client"
      onAdd={() => alert("Client editor coming next.")}
    >
      <EmptyState
        title="No clients loaded"
        description="Your client records will appear here."
      />
    </AdminModule>
  );
}